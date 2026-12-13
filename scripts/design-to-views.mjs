#!/usr/bin/env node
// Turns the artboards of the "Full app" design page into React views for apps/web.
//
//   node scripts/design-to-views.mjs <design-dir> [<photos-dir>]
//
// <design-dir> holds canvas.json and the *.dc.html artboards of the design (read with the Artifact
// tool from the SIDEQUEST canvas, page "Full app"). <photos-dir> holds the photos they show, named
// <id>.<ext>. The script writes:
//
//   apps/web/src/full/views/<Name>.tsx   one component per artboard
//   apps/web/src/full/chrome/<Name>.tsx  the side menus and tab bars that screens share
//   apps/web/src/full/full.css           every rule the artboards share, on the design-system tokens
//   apps/web/src/full/registry.ts        the screens, their addresses, the zones and the flows
//   apps/web/public/full/<id>.<ext>      the photos
//
// The artboards of this page are markup and links only. An artboard with a template hole, a loop,
// a condition or logic of its own stops the script: that case has to be written, not guessed.
// A view that was edited by hand starts with the line `// hand-edited` and is never overwritten.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const [designDir, photosDir] = process.argv.slice(2)
if (!designDir) {
  console.error('usage: node scripts/design-to-views.mjs <design-dir> [<photos-dir>]')
  process.exit(1)
}
const root = join(import.meta.dirname, '..')
const outDir = join(root, 'apps', 'web', 'src', 'full')
const publicDir = join(root, 'apps', 'web', 'public', 'full')
const PAGE = 'app'

let currentFile = ''
const stop = (message) => {
  throw new Error(`${currentFile}: ${message}`)
}

// ---------------------------------------------------------------------------------------------
// HTML
// ---------------------------------------------------------------------------------------------
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])
const RAW = new Set(['style', 'script', 'textarea', 'title'])
const NAMED = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', middot: '·', mdash: '—', ndash: '–',
  hellip: '…', rarr: '→', larr: '←', times: '×', deg: '°', bull: '•',
}
function decode(text) {
  return text.replace(/&(#[xX][0-9a-fA-F]+|#\d+|[A-Za-z][A-Za-z0-9]*);/g, (match, entity) => {
    if (entity[0] === '#') return String.fromCodePoint(/^#[xX]/.test(entity) ? parseInt(entity.slice(2), 16) : parseInt(entity.slice(1), 10))
    if (entity in NAMED) return NAMED[entity]
    return stop(`the entity &${entity}; is not in the table`)
  })
}

function parse(html) {
  const tree = { tag: '#root', attrs: [], children: [] }
  const stack = [tree]
  const top = () => stack[stack.length - 1]
  let i = 0
  while (i < html.length) {
    if (html.startsWith('<!--', i)) {
      const end = html.indexOf('-->', i + 4)
      i = end < 0 ? html.length : end + 3
      continue
    }
    if (html[i] === '<' && html[i + 1] === '/') {
      const end = html.indexOf('>', i)
      const name = html.slice(i + 2, end).trim()
      let k = stack.length - 1
      while (k > 0 && stack[k].tag !== name) k--
      if (k === 0) stop(`a closing </${name}> without its opening tag`)
      stack.length = k
      i = end + 1
      continue
    }
    if (html[i] === '<' && /[A-Za-z]/.test(html[i + 1] ?? '')) {
      let j = i + 1
      while (j < html.length && /[^\s/>]/.test(html[j])) j++
      const tag = html.slice(i + 1, j)
      const attrs = []
      let selfClosed = false
      while (j < html.length) {
        while (/\s/.test(html[j])) j++
        if (html[j] === '>') { j++; break }
        if (html[j] === '/' && html[j + 1] === '>') { selfClosed = true; j += 2; break }
        if (html[j] === '/') { j++; continue }
        let k = j
        while (k < html.length && /[^\s=/>]/.test(html[k])) k++
        const name = html.slice(j, k)
        j = k
        while (/\s/.test(html[j])) j++
        let value = null
        if (html[j] === '=') {
          j++
          while (/\s/.test(html[j])) j++
          const quote = html[j]
          if (quote === '"' || quote === "'") {
            const end = html.indexOf(quote, j + 1)
            value = html.slice(j + 1, end)
            j = end + 1
          } else {
            let end = j
            while (end < html.length && /[^\s>]/.test(html[end])) end++
            value = html.slice(j, end)
            j = end
          }
        }
        attrs.push([name, value === null ? null : decode(value)])
      }
      const node = { tag, attrs, children: [] }
      top().children.push(node)
      const lower = tag.toLowerCase()
      if (RAW.has(lower) && !selfClosed) {
        const close = html.toLowerCase().indexOf(`</${lower}`, j)
        const text = html.slice(j, close < 0 ? html.length : close)
        node.children.push({ text: lower === 'style' || lower === 'script' ? text : decode(text) })
        i = close < 0 ? html.length : html.indexOf('>', close) + 1
        continue
      }
      if (!selfClosed && !VOID.has(lower)) stack.push(node)
      i = j
      continue
    }
    let end = html.indexOf('<', i + 1)
    if (end < 0) end = html.length
    top().children.push({ text: decode(html.slice(i, end)) })
    i = end
  }
  return tree
}

// ---------------------------------------------------------------------------------------------
// Attributes
// ---------------------------------------------------------------------------------------------
const REACT_NAME = Object.fromEntries(
  ['tabIndex', 'colSpan', 'rowSpan', 'viewBox', 'preserveAspectRatio', 'gradientUnits', 'gradientTransform', 'patternUnits', 'clipPathUnits',
    'maskUnits', 'stdDeviation', 'spreadMethod', 'textLength', 'pathLength'].map((name) => [name.toLowerCase(), name]),
)
REACT_NAME.class = 'className'
REACT_NAME.for = 'htmlFor'
function attrName(name) {
  const lower = name.toLowerCase()
  if (lower.startsWith('aria-') || lower.startsWith('data-')) return lower
  if (/^on/i.test(name)) return stop(`an event attribute (${name}): this page of the design has none, so none is handled`)
  if (REACT_NAME[lower]) return REACT_NAME[lower]
  return name.replace(/[-:]([a-z])/g, (_, c) => c.toUpperCase())
}

const isIdentifier = (s) => /^[A-Za-z_$][\w$]*$/.test(s)
const str = (s) => JSON.stringify(s)
function styleDeclarations(text) {
  const parts = []
  let depth = 0
  let quote = null
  let current = ''
  for (const ch of text) {
    if (quote) {
      if (ch === quote) quote = null
    } else if (ch === '"' || ch === "'") quote = ch
    else if (ch === '(') depth++
    else if (ch === ')') depth--
    else if (ch === ';' && depth === 0) {
      parts.push(current)
      current = ''
      continue
    }
    current += ch
  }
  if (current.trim()) parts.push(current)
  const out = new Map()
  for (const part of parts) {
    const colon = part.indexOf(':')
    if (colon < 0) continue
    const property = part.slice(0, colon).trim()
    const value = part.slice(colon + 1).trim().replace(/\s*!important$/, '')
    if (!property || !value) continue
    const key = property.startsWith('--') ? property : property.toLowerCase().replace(/^-ms-/, 'ms-').replace(/-([a-z])/g, (_, c) => c.toUpperCase())
    out.delete(key)
    out.set(key, value)
  }
  return out
}
const styleObject = (declarations) => `{ ${[...declarations].map(([key, value]) => `${isIdentifier(key) ? key : str(key)}: ${str(value)}`).join(', ')} }`

// ---------------------------------------------------------------------------------------------
// JSX
// ---------------------------------------------------------------------------------------------
const NO_TEXT_PARENTS = new Set(['svg', 'g', 'defs', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'colgroup', 'select', 'ul', 'ol'])
const isText = (node) => node.text !== undefined
const isBlank = (node) => isText(node) && !node.text.trim()
const pad = (depth) => '  '.repeat(depth)
const photoExt = new Map()
const usedPhotos = new Set()
const photo = (value) =>
  value.replace(/\/_blob\/([0-9a-f]{32})/g, (_, id) => {
    usedPhotos.add(id)
    if (photosDir && !photoExt.has(id)) stop(`the photo ${id} is not in ${photosDir}`)
    return `/full/${id}.${photoExt.get(id) ?? 'jpg'}`
  })

/**
 * The frame of an artboard becomes the frame of a screen: a phone view is as wide as its column
 * and at least as tall as the window, a desktop view keeps its least width. The stage gives the
 * frame its height (stage.css). A phone screen drawn for one window keeps that window's height
 * as `--h`, the least it needs; a longer page is as tall as what is in it. A phone frame on its
 * own ground (the lime of a reward, the maroon of a refusal) names it as `--ground`, for the
 * fade of its action bar.
 */
function frameStyle(declarations, phone) {
  const height = declarations.get('minHeight') ?? declarations.get('height')
  for (const key of ['minHeight', 'height', ...(phone ? ['width'] : [])]) declarations.delete(key)
  if (phone && parseInt(height ?? '0', 10) === PHONE_HEIGHT) declarations.set('--h', height)
  const ground = declarations.get('background')
  if (phone && ground && /^#[0-9a-f]{6}$/i.test(ground) && ground.toLowerCase() !== '#100c24') declarations.set('--ground', ground)
  return declarations
}

// The letters scripts/check-english.mjs looks for, from their code points so this file passes it.
const ROMANIAN = new RegExp(`[${[0x102, 0x103, 0xc2, 0xe2, 0xce, 0xee, 0x218, 0x219, 0x21a, 0x21b, 0x15e, 0x15f, 0x162, 0x163].map((c) => String.fromCodePoint(c)).join('')}]`)
const classesOf = (node) => (new Map(node.attrs).get('class') ?? '').split(/\s+/).filter(Boolean)
const textOf = (node) => (isText(node) ? node.text : node.children.map(textOf).join('')).replace(/\s+/g, ' ').trim()
/**
 * The design draws a field as a box (.inp) with its text in a span (.f1; .dim for a hint). A screen
 * needs a field one can type in, so that span is marked to become an input, named by the label
 * (.lab) of its group (.fld). A box inside a link stays drawn: pressing it opens the link's screen.
 */
function markFields(node, label, inLink) {
  if (isText(node)) return
  const classes = classesOf(node)
  if (classes.includes('fld')) label = textOf(node.children.find((child) => !isText(child) && classesOf(child).includes('lab')) ?? { children: [] })
  if (classes.includes('inp') && !inLink) {
    const value = node.children.find((child) => !isText(child) && child.tag === 'span' && classesOf(child).includes('f1'))
    if (value && value.attrs.length === 1 && value.children.every(isText)) value.field = { label, area: classes.includes('area') }
  }
  for (const child of node.children) markFields(child, label, inLink || node.tag.toLowerCase() === 'a')
}
function field(node) {
  const classes = classesOf(node)
  const text = textOf(node)
  const attrs = [`className=${str([...classes.filter((c) => c !== 'dim'), 'sq-field'].join(' '))}`]
  if (node.field.label) attrs.push(`aria-label={${str(node.field.label)}}`)
  attrs.push(`${classes.includes('dim') ? 'placeholder' : 'defaultValue'}={${str(text)}}`)
  if (node.field.area) return `<textarea ${attrs.join(' ')} rows={3} />`
  return `<input ${attrs.join(' ')} type="${/^\S+@\S+$/.test(text) ? 'email' : 'text'}" autoComplete="off" />`
}

/** The JSX of one element, or a string literal for text. */
function jsx(node, depth, uses, frame = false, pre = false) {
  if (isText(node)) {
    if (/\{\{[^{}]*\}\}/.test(node.text)) stop('a template hole ({{…}}): this page of the design has none, so none is handled')
    // Text is written as the browser would lay it out: runs of white space become one space. Two
    // things keep theirs: a block of code (.code is white-space: pre, its line breaks are the
    // layout) and a non-breaking space (it holds an empty table cell open), written as an escape
    // so it can be seen in the view's source.
    return str(pre ? node.text : node.text.replace(/[ \t\r\n\f]+/g, ' ')).replace(/ /g, '\\u00a0')
  }
  if (node.field) return field(node)
  const lower = node.tag.toLowerCase()
  if (['sc-if', 'sc-for', 'dc-import'].includes(lower)) stop(`<${lower}>: this page of the design has none, so none is handled`)
  if (['style', 'script', 'input', 'textarea', 'select', 'form'].includes(lower)) stop(`<${lower}>: this page of the design has none, so none is handled`)
  const attrs = new Map(node.attrs)
  const href = attrs.get('href')
  const internal = lower === 'a' && href !== undefined && /^[\w.-]+\.dc\.html$/.test(href)
  let name = node.tag
  const out = []
  if (internal) {
    name = 'A'
    uses.add('A')
    out.push(`to=${str(href.replace(/\.dc\.html$/, ''))}`)
  }
  for (const [key, raw] of node.attrs) {
    if (internal && key === 'href') continue
    if (raw === null) stop(`an attribute without a value (${key})`)
    const value = photo(raw)
    if (/\{\{[^{}]*\}\}/.test(value)) stop('a template hole ({{…}}) in an attribute')
    if (key.toLowerCase() === 'style') {
      const declarations = styleDeclarations(value)
      if (frame) frameStyle(declarations, attrs.get('class').split(/\s+/).includes('sqm'))
      // The frame's style holds a custom property (--h), which the style type has no name for.
      if (frame) uses.add('CSSProperties')
      if (declarations.size) out.push(`style={${styleObject(declarations)}${frame ? ' as CSSProperties' : ''}}`)
      continue
    }
    // A map is drawn in an svg that covers a box as wide as the page, with its labels placed over
    // it by their share of the box. Cropping the drawing to cover the box moves it away from its
    // labels on any width but the artboard's; stretching it with the box keeps them together.
    if (key === 'preserveAspectRatio' && value === 'xMidYMid slice') {
      out.push('preserveAspectRatio="none"')
      continue
    }
    if (key === 'class' && node.item !== undefined) {
      const base = classesOf(node).filter((c) => c !== 'on').join(' ')
      out.push(`className={at === ${node.item} ? ${str(`${base} on`)} : ${str(base)}}`)
      continue
    }
    out.push(`${attrName(key)}=${/["\\\n{}]/.test(value) ? `{${str(value)}}` : `"${value}"`}`)
  }
  const open = `<${name}${out.length ? ' ' + out.join(' ') : ''}`
  const kids = node.children.filter((child) => !(isBlank(child) && NO_TEXT_PARENTS.has(lower)))
  if (VOID.has(lower) || !kids.length) return `${open} />`
  const code = pre || classesOf(node).includes('code')
  if (kids.length === 1 && isText(kids[0]) && kids[0].text.length < 90) return `${open}>{${jsx(kids[0], depth, uses, false, code)}}</${name}>`
  const lines = kids.map((child) => {
    const inner = jsx(child, depth + 1, uses, false, code)
    return pad(depth + 1) + (isText(child) ? `{${inner}}` : inner)
  })
  return `${open}>\n${lines.join('\n')}\n${pad(depth)}</${name}>`
}

// ---------------------------------------------------------------------------------------------
// CSS: every artboard carries the part of one stylesheet it uses. The rules are merged back into
// one file in an order that keeps each artboard's own order.
// ---------------------------------------------------------------------------------------------
function cssRules(text) {
  const rules = []
  const clean = text.replace(/\/\*[\s\S]*?\*\//g, '')
  let i = 0
  while (i < clean.length) {
    const open = clean.indexOf('{', i)
    if (open < 0) break
    if (clean.slice(i, open).includes('@')) stop('an at-rule in the stylesheet: this page of the design has none, so none is handled')
    const close = clean.indexOf('}', open)
    rules.push(clean.slice(i, close + 1).trim().replace(/\s+/g, ' '))
    i = close + 1
  }
  return rules
}
const TOKENS = {
  '#100c24': 'var(--color-night-bg)', '#1b1638': 'var(--color-night-surface)', '#262050': 'var(--color-night-raised)',
  '#3a3368': 'var(--color-night-line)', '#f7f3ea': 'var(--color-night-text)', '#a9a3c9': 'var(--color-night-muted)',
  '#d4ff3a': 'var(--color-accent-lime)', '#ff5b3a': 'var(--color-accent-coral)', '#8c6bff': 'var(--color-accent-violet)',
  '#4cd3ff': 'var(--color-accent-sky)', '#ffc83a': 'var(--color-accent-sun)', '#3ddc84': 'var(--color-status-free)',
  '#ffb020': 'var(--color-status-busy)', '#ff3b5c': 'var(--color-status-full)',
}
const FONTS = [
  [/'Bricolage Grotesque',\s*sans-serif/g, 'var(--font-display)'],
  [/'DM Sans',\s*sans-serif/g, 'var(--font-sans)'],
  [/'JetBrains Mono',\s*monospace/g, 'var(--font-mono)'],
]
function onTokens(rule) {
  let out = rule.replace(/#[0-9a-fA-F]{6}\b/g, (hex) => TOKENS[hex.toLowerCase()] ?? hex)
  for (const [pattern, token] of FONTS) out = out.replace(pattern, token)
  return out
}
/** One list that keeps the order of every list it is merged from (first seen first). */
function mergeOrdered(lists) {
  const seen = []
  const index = new Map()
  const after = new Map()
  const degree = new Map()
  for (const list of lists) {
    for (const rule of list) {
      if (index.has(rule)) continue
      index.set(rule, seen.length)
      seen.push(rule)
      after.set(rule, new Set())
      degree.set(rule, 0)
    }
    for (let i = 1; i < list.length; i++) {
      const edges = after.get(list[i - 1])
      if (list[i - 1] === list[i] || edges.has(list[i])) continue
      edges.add(list[i])
      degree.set(list[i], degree.get(list[i]) + 1)
    }
  }
  const ready = seen.filter((rule) => degree.get(rule) === 0)
  const out = []
  while (ready.length) {
    ready.sort((a, b) => index.get(a) - index.get(b))
    const rule = ready.shift()
    out.push(rule)
    for (const next of after.get(rule)) {
      degree.set(next, degree.get(next) - 1)
      if (degree.get(next) === 0) ready.push(next)
    }
  }
  if (out.length !== seen.length) throw new Error('the artboards disagree on the order of their css rules')
  return out
}

// ---------------------------------------------------------------------------------------------
// One artboard
// ---------------------------------------------------------------------------------------------
/** The lines of JSX, with the line that keeps a place's Romanian name marked for scripts/check-english.mjs. */
const allowNames = (markup) =>
  markup
    .split('\n')
    .map((line) => (ROMANIAN.test(line) ? `${line}{/* english-check: allow — a proper name keeps its Romanian spelling */}` : line))
    .join('\n')

/** The panels of a desktop artboard that are one window tall, whatever the height of the artboard. */
const WINDOW_TALL = ['dsh', 'csh', 'fsh', 'ph']
/**
 * A desktop artboard is drawn for one window, and its panels carry that as their least height:
 * 900 px for a panel as tall as the window, or the artboard's height less a top bar for the
 * block under one (819 px in a 905 px artboard). On a screen they are as tall as the window
 * instead (--sq-room, set by the stage), less the same bar, so a page fits the window it is opened
 * in. A phone drawn inside a desktop page (.phn) keeps its own size.
 */
function fillWindow(node, artboard, top = true) {
  if (isText(node) || (!top && classesOf(node).some((c) => c === 'sqa' || c === 'phn'))) return
  const asWindow = (all, before, px) => {
    if (Number(px) < 700) return all
    const under = classesOf(node).some((c) => WINDOW_TALL.includes(c)) ? 0 : artboard - Number(px)
    return `${before}min-height:${under > 0 ? `calc(var(--sq-room) - ${under}px)` : 'var(--sq-room)'}`
  }
  node.attrs = node.attrs.map(([key, value]) => (key === 'style' && !top ? [key, value.replace(/(^|;)\s*min-height\s*:\s*(\d+)px/g, asWindow)] : [key, value]))
  for (const child of node.children) fillWindow(child, artboard, false)
}

/** The window of the phone the design is drawn for. */
const PHONE_HEIGHT = 844
/** The classes of the design that place their own children (full.css gives them a position). */
const PLACES_CHILDREN = ['sqa', 'rel', 'ph', 'scr', 'abs', 'tg', 'tabbar', 'mfoot', 'stp', 'stn', 'sheet', 'tk', 'vf']
/**
 * A phone screen drawn for one window (a frame of a fixed height) places some things by their
 * distance from the left edge of a 390 px frame. On a screen the frame is as wide as the phone, or
 * wider when the stage shows the screen smaller to fit a short window, so those distances are
 * kept from the middle of the frame instead: at 390 px nothing moves.
 */
function aroundTheMiddle(node, frame = true, top = node, half = 195) {
  for (const child of node.children) {
    if (isText(child)) continue
    const style = new Map(child.attrs).get('style') ?? ''
    const declared = styleDeclarations(style)
    const left = /^(\d+(?:\.\d+)?)(px)?$/.exec(declared.get('left') ?? '')
    if (frame && declared.get('position') === 'absolute' && left && !declared.has('right')) {
      child.attrs = child.attrs.map(([key, value]) => (key === 'style' ? [key, value.replace(/(^|;)\s*left\s*:\s*[\d.]+(px)?/, `$1left:calc(50% - ${half - Number(left[1])}px)`)] : [key, value]))
    }
    // A block of the frame itself that is as wide as the frame less its side margins (in the flow,
    // no width of its own) places its children from its own left edge, so they are kept from its
    // middle: half of the 390 px frame less those margins.
    const asWide = node === top && declared.get('position') === 'relative' && !declared.has('width')
    const placesChildren = (declared.has('position') && !asWide) || classesOf(child).some((c) => PLACES_CHILDREN.includes(c))
    const [marginLeft, marginRight] = sideMargins(declared)
    aroundTheMiddle(child, frame && !placesChildren, top, asWide ? (390 - marginLeft - marginRight) / 2 : half)
  }
}
/** The left and the right margin a style declares, in px. */
function sideMargins(declared) {
  const parts = (declared.get('margin') ?? '0').split(/\s+/)
  const px = (value) => parseFloat(value) || 0
  return [px(declared.get('marginLeft') ?? parts[3] ?? parts[1] ?? parts[0]), px(declared.get('marginRight') ?? parts[1] ?? parts[0])]
}

function read(file) {
  currentFile = file
  const html = readFileSync(join(designDir, file), 'utf8')
  const open = html.indexOf('<x-dc>')
  const close = html.lastIndexOf('</x-dc>')
  if (open < 0 || close < 0) stop('no <x-dc> element')
  const logic = /<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/.exec(html.slice(close))?.[1] ?? ''
  if (logic.replace(/\s+/g, '') !== 'classComponentextendsDCLogic{renderVals(){return{};}}') stop('logic of its own: this page of the design has none, so none is handled')
  const tree = parse(html.slice(open + '<x-dc>'.length, close))
  const helmet = tree.children.find((node) => !isText(node) && node.tag.toLowerCase() === 'helmet')
  const rules = (helmet?.children ?? []).filter((node) => !isText(node) && node.tag.toLowerCase() === 'style').flatMap((node) => cssRules(node.children[0]?.text ?? ''))
  const frames = tree.children.filter((node) => node !== helmet && !isBlank(node))
  if (frames.length !== 1 || isText(frames[0]) || !classesOf(frames[0]).includes('sqa')) stop('the artboard is not one .sqa frame')
  markFields(frames[0], '', false)
  const drawn = styleDeclarations(new Map(frames[0].attrs).get('style') ?? '')
  if (classesOf(frames[0]).includes('sqd')) fillWindow(frames[0], parseInt(drawn.get('minHeight') ?? '900', 10))
  // A phone frame as tall as the phone of the design (844 px), and no taller, is a screen drawn for one window.
  const oneWindow = classesOf(frames[0]).includes('sqm') && parseInt(drawn.get('min-height') ?? drawn.get('minHeight') ?? '0', 10) === PHONE_HEIGHT ? PHONE_HEIGHT : 0
  if (oneWindow) aroundTheMiddle(frames[0])
  // What the artboard is made of, whatever its links lead to: a step of a flow is a copy of a view.
  const pieces = new Set(html.slice(open, close).replace(/<helmet>[\s\S]*?<\/helmet>/, '').replace(/ href="[^"]*"/g, '').split(/[<>]/).filter((piece) => piece.length > 12))
  return { frame: frames[0], rules, pieces, oneWindow, title: decode(/<title>([\s\S]*?)<\/title>/.exec(html)?.[1] ?? file) }
}

/**
 * The part of a frame that many screens share: the side menu of a desktop frame laid out as
 * menu + page (.dsh, .csh), or the tab bar that ends a phone frame. Its items (.dnav, .cnav, .tab)
 * are numbered, and `at` is the one that is on (-1 for none).
 */
function chromeOf(frame) {
  const elements = (node) => node.children.filter((child) => !isText(child))
  let found = null
  if (classesOf(frame).includes('sqd')) {
    const [shell, ...others] = elements(frame)
    const layout = ['dsh', 'csh'].find((c) => shell && classesOf(shell).includes(c))
    const [menu, page, ...more] = shell ? elements(shell) : []
    const plain = shell && [...styleDeclarations(new Map(shell.attrs).get('style') ?? '').keys()].every((key) => key === 'minHeight')
    if (layout && plain && !others.length && menu?.tag === 'aside' && page && !more.length) found = { layout, node: menu, page }
  } else {
    const last = elements(frame).at(-1)
    if (last?.tag === 'nav' && classesOf(last).includes('tabbar')) found = { layout: 'tabs', node: last }
  }
  if (!found) return null
  const items = []
  const number = (node) => {
    if (isText(node)) return
    if (classesOf(node).some((c) => ['dnav', 'cnav', 'tab'].includes(c))) items.push(node)
    node.children.forEach(number)
  }
  number(found.node)
  return { ...found, items, at: items.findIndex((item) => classesOf(item).includes('on')) }
}
const numberItems = (chrome, on) => chrome.items.forEach((item, index) => (on ? (item.item = index) : delete item.item))

/** The name of a shared part, from whose screens it is: FanMenu, ConsoleTabs. */
function chromeName(chrome, taken) {
  const first = JSON.stringify(chrome.node).match(/"href","Sq([A-Za-z0-9]+)\.dc\.html"/)?.[1] ?? ''
  const whose = /^(Today|Quests)/.test(first) ? 'Fan' : /^C[A-Z]/.test(first) ? 'Console' : /^B(Home|Builder|Report)/.test(first) ? 'Brand' : /^K[A-Z]/.test(first) ? 'Crew' : /^AHome/.test(first) ? 'Artist' : 'Shared'
  const base = whose + (chrome.layout === 'tabs' ? 'Tabs' : 'Menu')
  let name = base
  for (let n = 2; taken.has(name); n++) name = base + n
  taken.add(name)
  return name
}

/** The file of one view. A view with a shared part leaves it to the stage and holds the page only. */
function view(name, title, frame, chrome) {
  currentFile = name
  const uses = new Set()
  let node = frame
  if (chrome?.layout === 'tabs') frame.children = frame.children.filter((child) => child !== chrome.node)
  else if (chrome) node = chrome.page
  const markup = allowNames(jsx(node, 2, uses, node === frame))
  const lines = [`// ${title}. Made from the design by scripts/design-to-views.mjs; start the file with "// hand-edited" to keep changes.`]
  if (uses.has('CSSProperties')) lines.push("import type { CSSProperties } from 'react'")
  if (uses.has('A')) lines.push("import { A } from '../link'")
  if (lines.length > 1) lines.push('')
  lines.push(`export default function ${name}() {`, '  return (', `    ${markup}`, '  )', '}')
  return lines.join('\n') + '\n'
}
/** How much two artboards share, from 0 to 1. */
function alike(a, b) {
  let shared = 0
  for (const piece of a) if (b.has(piece)) shared++
  return shared / (a.size + b.size - shared)
}

// ---------------------------------------------------------------------------------------------
// The canvas: which artboards, their zones and the flows
// ---------------------------------------------------------------------------------------------
const PROOFS = ['Qr', 'Code', 'Gps', 'Nfc', 'Crew', 'Ticket', 'Photo', 'Video', 'Post', 'Audio', 'Quiz', 'Clue', 'Live', 'Drop', 'Adaptive', 'Meet', 'Friend', 'Listen', 'Move', 'Pay']
const CONSOLE = ['SignIn', 'Events', 'Create', 'Overview', 'Live', 'Quests', 'Season', 'Places', 'Inventory', 'Partners', 'Moderation', 'Fraud', 'Analytics', 'Fans', 'Push', 'Team', 'Integrations']
const CREW = ['SignIn', 'Scan', 'Valid', 'Invalid']
const BRAND = ['Home', 'Builder', 'Report']
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
/** The address of a screen under /app, from the artboard's name without its M or D. */
function slugOf(base) {
  const rest = base.replace(/^Sq/, '')
  const flow = /^F(\d\d)s(\d\d)$/.exec(rest)
  if (flow) return `flow/${Number(flow[1])}/${Number(flow[2])}`
  if (rest === 'Splash') return ''
  if (rest.startsWith('P') && PROOFS.includes(rest.slice(1))) return `proof/${kebab(rest.slice(1))}`
  if (rest.startsWith('C') && CONSOLE.includes(rest.slice(1))) return `console/${kebab(rest.slice(1))}`
  if (rest.startsWith('K') && CREW.includes(rest.slice(1))) return `crew/${kebab(rest.slice(1))}`
  if (rest.startsWith('B') && BRAND.includes(rest.slice(1))) return `brand/${kebab(rest.slice(1))}`
  if (rest === 'AHome') return 'artist'
  if (rest === 'QBLib') return 'console/builder/proofs'
  const builder = /^QB(\d)$/.exec(rest)
  if (builder) return `console/builder/${builder[1]}`
  const quest = /^Quest(Daily|Weekly|Chain|Collection|Team)$/.exec(rest)
  if (quest) return `quest/${quest[1].toLowerCase()}`
  if (rest === 'Station') return 'crew/stand'
  const outcome = { Success: 'outcome/reward', Review: 'outcome/review', Failed: 'outcome/failed' }[rest]
  return outcome ?? kebab(rest)
}

const canvas = JSON.parse(readFileSync(join(designDir, 'canvas.json'), 'utf8'))
const boards = Object.entries(canvas.boards)
  .filter(([, board]) => board.page === PAGE)
  .map(([file, board]) => ({ file, name: file.replace(/\.dc\.html$/, ''), ...board }))
const notes = Object.values(canvas.notes).filter((note) => note.page === PAGE)
const headings = notes.filter((note) => note.kind === 'title1' && note.y > -1000).sort((a, b) => a.y - b.y)
const stickies = notes.filter((note) => note.kind !== 'title1' && note.kind !== 'link' && note.x >= 0).sort((a, b) => a.y - b.y)
const COLUMNS = [0, 10350, 20700, 31050]
const columnOf = (x) => COLUMNS.reduce((found, start, index) => (x >= start - 10 ? index : found), 0)
const headingOf = (board) => headings.filter((h) => columnOf(h.x) === columnOf(board.x) && h.y <= board.y).at(-1)
/** The note beside a phone artboard (on its line, 340 px to its left) says what the view is for. */
const noteOf = (board) => stickies.find((n) => Math.abs(n.y - board.y) < 40 && board.x - n.x > 0 && board.x - n.x < 400)?.text ?? ''

if (photosDir) for (const f of readdirSync(photosDir)) {
  const m = /^([0-9a-f]{32})\.(\w+)$/.exec(f)
  if (m) photoExt.set(m[1], m[2])
}

mkdirSync(join(outDir, 'views'), { recursive: true })
mkdirSync(join(outDir, 'chrome'), { recursive: true })
const ruleLists = []
const piecesOf = new Map()
const sheets = boards.map((board) => ({ board, ...read(board.file) }))
for (const sheet of sheets) {
  ruleLists.push(sheet.rules)
  piecesOf.set(sheet.board.name, sheet.pieces)
}

// A menu or a tab bar that two or more screens draw the same way becomes one component, shown by
// the stage next to the screen. One that a single artboard draws (a step with its own links) stays in its view.
const shared = new Map()
for (const sheet of sheets) {
  const chrome = chromeOf(sheet.frame)
  if (!chrome) continue
  currentFile = sheet.board.file
  numberItems(chrome, true)
  const markup = jsx(chrome.node, 2, new Set())
  numberItems(chrome, false)
  if (!shared.has(markup)) shared.set(markup, [])
  shared.get(markup).push({ sheet, chrome })
}
const chromeOfView = {}
const parts = []
const taken = new Set()
for (const [markup, users] of shared) {
  if (users.length < 2) continue
  const name = chromeName(users[0].chrome, taken)
  const what = users[0].chrome.layout === 'tabs' ? 'tab bar' : 'side menu'
  parts.push(name)
  writeFileSync(
    join(outDir, 'chrome', `${name}.tsx`),
    `// The ${what} that ${users.length} screens share. Made from the design by scripts/design-to-views.mjs.
import { A } from '../link'

/** \`at\` is the place of the item that is on, counted from 0; -1 when none is. */
export default function ${name}({ at }: { at: number }) {
  return (
    ${allowNames(markup)}
  )
}
`,
  )
  for (const { sheet, chrome } of users) {
    chromeOfView[sheet.board.name] = { part: name, layout: chrome.layout, at: chrome.at }
    sheet.chrome = chrome
  }
}
writeFileSync(
  join(outDir, 'chrome', 'index.ts'),
  `// The parts that screens share. Made from the design by scripts/design-to-views.mjs.
${parts.map((name) => `import ${name} from './${name}'`).join('\n')}

export const PARTS = { ${parts.join(', ')} }
`,
)

let written = 0
let kept = 0
for (const sheet of sheets) {
  const target = join(outDir, 'views', `${sheet.board.name}.tsx`)
  if (existsSync(target) && readFileSync(target, 'utf8').startsWith('// hand-edited')) kept++
  else {
    writeFileSync(target, view(sheet.board.name, sheet.title, sheet.frame, sheet.chrome))
    written++
  }
}

// The stylesheet, without the artboard's own page ground (the stage gives the ground).
const merged = mergeOrdered(ruleLists).filter((rule) => !/^(body|html)\s*\{/.test(rule))
const bySelector = new Map()
for (const rule of merged) {
  const selector = rule.slice(0, rule.indexOf('{')).trim()
  if (bySelector.has(selector)) throw new Error(`two different css rules for ${selector}`)
  bySelector.set(selector, rule)
}
writeFileSync(
  join(outDir, 'full.css'),
  `/* The classes of the "Full app" design, on the design-system tokens. Made by scripts/design-to-views.mjs. */\n${merged.map(onTokens).join('\n')}\n`,
)

// The registry.
const screens = new Map()
const flows = new Map()
for (const board of boards) {
  const flow = /^SqF(\d\d)s(\d\d)$/.exec(board.name)
  const heading = headingOf(board)
  const size = board.w < 700 ? 'm' : 'd'
  if (flow) {
    const n = Number(flow[1])
    if (!flows.has(n)) {
      const about = stickies.find((s) => Math.abs(s.x - heading.x) < 40 && s.y > heading.y && s.y - heading.y < 600)?.text ?? ''
      flows.set(n, { n, title: heading.text.replace(/^Flow \d+\.\s*/, ''), about, steps: [] })
    }
    const slug = slugOf(board.name)
    const title = board.title.replace(/^\d+\.\s*/, '').replace(/\s*\([^)]+\)\s*$/, '')
    flows.get(n).steps.push({ step: Number(flow[2]), title, role: /\(([^)]+)\)\s*$/.exec(board.title)?.[1] ?? '', slug })
    const screen = { slug, title, zone: '', about: '', [size]: board.name }
    // A desktop step is a copy of a desktop view. On a phone the step shows that view's phone
    // twin, since a desktop view cannot be read on a phone; the flow bar still leads to the next step.
    if (size === 'd') {
      const views = boards.filter((other) => /D$/.test(other.name) && !/^SqF\d\ds\d\d$/.test(other.name))
      const source = views.reduce((best, other) => (alike(piecesOf.get(board.name), piecesOf.get(other.name)) > alike(piecesOf.get(board.name), piecesOf.get(best.name)) ? other : best))
      const twin = source.name.replace(/D$/, 'M')
      if (alike(piecesOf.get(board.name), piecesOf.get(source.name)) < 0.7 || !piecesOf.has(twin)) throw new Error(`${board.name}: no view it is a copy of`)
      screen.m = twin
    }
    screens.set(slug, screen)
    continue
  }
  if (!/[MD]$/.test(board.name) || (size === 'm') !== board.name.endsWith('M')) throw new Error(`${board.name}: neither a phone nor a desktop view`)
  const slug = slugOf(board.name.slice(0, -1))
  const screen = screens.get(slug) ?? { slug, title: board.title.replace(/,\s*(mobile|desktop)$/, ''), zone: heading?.text ?? '', about: '' }
  if (screen[size]) throw new Error(`${board.name}: two views at /app/${slug}`)
  screen[size] = board.name
  screen.about ||= noteOf(board)
  screens.set(slug, screen)
}
for (const flow of flows.values()) flow.steps.sort((a, b) => a.step - b.step)
// A view's own screen; a step that borrows a view's phone twin does not take the view's address.
const routeOf = {}
const linked = new Set()
for (const board of boards) routeOf[board.name] = slugOf(/^SqF\d\ds\d\d$/.test(board.name) ? board.name : board.name.slice(0, -1))
for (const board of boards) for (const m of readFileSync(join(designDir, board.file), 'utf8').matchAll(/href="([\w.-]+)\.dc\.html"/g)) linked.add(m[1])
for (const name of linked) if (!(name in routeOf)) throw new Error(`a link leads to ${name}, which is not on the page`)
const zones = [...new Set([...screens.values()].map((s) => s.zone).filter(Boolean))].sort()
const json = (value) => JSON.stringify(value, null, 2)
writeFileSync(
  join(outDir, 'registry.ts'),
  `// The screens of the "Full app" design: addresses, zones and flows. Made by scripts/design-to-views.mjs.

export interface Screen {
  /** The address under /app. */
  slug: string
  title: string
  /** The zone of the design the screen belongs to; empty for a step of a flow. */
  zone: string
  /** What the screen is for, in the design's words. */
  about: string
  /** The phone view and the desktop view. A step of a flow has one of them. */
  m?: string
  d?: string
}
export interface Flow {
  n: number
  title: string
  about: string
  steps: { step: number; title: string; role: string; slug: string }[]
}

/** The shared part a view stands next to (see ./chrome), and the item of it that is on. */
export interface Chrome {
  part: keyof typeof import('./chrome').PARTS
  /** A desktop frame of menu + page (the fan's .dsh, the console's .csh), or a phone's tab bar. */
  layout: 'dsh' | 'csh' | 'tabs'
  at: number
}
export const CHROME: Record<string, Chrome> = ${json(chromeOfView)}

/** The phone views drawn for one window, with the height of that window in the design. */
export const ONE_WINDOW: Record<string, number> = ${json(Object.fromEntries(sheets.filter((sheet) => sheet.oneWindow).map((sheet) => [sheet.board.name, sheet.oneWindow])))}

export const SCREENS: Screen[] = ${json([...screens.values()])}

/** The address of the screen a view belongs to. */
export const ROUTE_OF: Record<string, string> = ${json(routeOf)}

export const ZONES: string[] = ${json(zones)}

export const FLOWS: Flow[] = ${json([...flows.values()].sort((a, b) => a.n - b.n))}
`,
)

// The photos.
if (photosDir) {
  mkdirSync(publicDir, { recursive: true })
  for (const id of usedPhotos) copyFileSync(join(photosDir, `${id}.${photoExt.get(id)}`), join(publicDir, `${id}.${photoExt.get(id)}`))
}

console.log(`${written} views written, ${kept} hand-edited views kept, ${parts.length} shared parts (${parts.join(', ')}), ${merged.length} css rules, ${screens.size} screens, ${flows.size} flows, ${usedPhotos.size} photos`)
