#!/usr/bin/env node
// Builds the generated parts of the design system from its sources. Run: node design-system/build.mjs
//
//   tokens.json  -> tokens.css             what the app imports (the layout the Claude Design System page compiles)
//   icons.json   -> assets/Icons/*.svg     one file per icon
//                -> components/bundle.js   the ICONS block between the icons:start and icons:end markers
//   all of it    -> index.html             a standalone page: open it from disk, no server needed
import { mkdirSync, readFileSync, readdirSync, existsSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(fileURLToPath(import.meta.url))
const read = (path) => readFileSync(join(root, path), 'utf8')
const write = (path, text) => {
  mkdirSync(dirname(join(root, path)), { recursive: true })
  writeFileSync(join(root, path), text)
}
const escapeHtml = (text) => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const tokens = JSON.parse(read('tokens.json'))
const icons = JSON.parse(read('icons.json'))

/** The stroke of the icon files: an SVG shown through <img> cannot inherit a colour. */
const ICON_FILE_INK = '#F7F3EA'
const FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700..800&family=DM+Sans:opsz,wght@9..40,400..700&family=JetBrains+Mono:wght@700&display=swap'
const REACT = 'https://cdn.jsdelivr.net/npm/react@18.3.1/umd/react.production.min.js'
const REACT_DOM = 'https://cdn.jsdelivr.net/npm/react-dom@18.3.1/umd/react-dom.production.min.js'

// --- tokens.css -------------------------------------------------------------------------------

const length = (value) => (typeof value === 'number' ? `${value}px` : value)

function tokensCss() {
  const [first, ...otherThemes] = tokens.color.themes.map((theme) => theme.id)
  const colorIn = (token, theme) => (typeof token.value === 'string' ? token.value : (token.value[theme] ?? token.value[first]))
  const cssColor = (value) => (/^\{.+\}$/.test(value) ? `var(--${value.slice(1, -1)})` : value)
  const lines = [`/* ${tokens.name} — generated from tokens.json */`]

  lines.push(`:root, [data-theme="${first}"] {`)
  for (const token of tokens.color.tokens) lines.push(`  --${token.name}: ${cssColor(colorIn(token, first))};`)
  lines.push('}')
  for (const theme of otherThemes) {
    lines.push(`[data-theme="${theme}"] {`)
    for (const token of tokens.color.tokens) {
      if (typeof token.value !== 'string' && token.value[theme]) lines.push(`  --${token.name}: ${cssColor(token.value[theme])};`)
    }
    lines.push('}')
  }

  lines.push(':root {')
  for (const token of [...tokens.spacing.tokens, ...tokens.radius.tokens]) lines.push(`  --${token.name}: ${length(token.value)};`)
  for (const [key, stack] of Object.entries(tokens.type.families)) lines.push(`  --font-${key}: ${stack};`)
  lines.push('}')

  for (const group of tokens.type.groups) {
    for (const style of group.styles) {
      const declarations = [
        `font-family: var(--font-${style.family ?? group.family})`,
        `font-size: ${length(style.fontSize)}`,
        `line-height: ${length(style.lineHeight)}`,
        `font-weight: ${style.fontWeight}`,
      ]
      if (style.letterSpacing) declarations.push(`letter-spacing: ${length(style.letterSpacing)}`)
      lines.push(`.${style.name} { ${declarations.join('; ')}; }`)
    }
  }
  return `${lines.join('\n')}\n`
}

// --- icons ------------------------------------------------------------------------------------

const iconSvg = (paths, stroke, size = 24) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${paths.map((d) => `<path d="${d}"/>`).join('')}</svg>`

function writeIconFiles() {
  for (const [name, paths] of Object.entries(icons)) write(`assets/Icons/${name}.svg`, `${iconSvg(paths, ICON_FILE_INK)}\n`)
}

function injectIconsIntoBundle() {
  const marker = /(\/\* icons:start[^*]*\*\/)[\s\S]*?(\/\* icons:end \*\/)/
  const bundle = read('components/bundle.js')
  if (!marker.test(bundle)) throw new Error('components/bundle.js has lost its icons:start / icons:end markers')
  const entries = Object.entries(icons).map(([name, paths]) => `    ${JSON.stringify(name)}: ${JSON.stringify(paths)}`)
  write('components/bundle.js', bundle.replace(marker, (_, start, end) => `${start}\n  var ICONS = {\n${entries.join(',\n')}\n  };\n  ${end}`))
}

// --- index.html -------------------------------------------------------------------------------

/** A component preview as the Claude page frames it: tokens, the stylesheet, React and the bundle are loaded first. */
function framedPreview(component) {
  const preview = read(`components/${component}/preview.html`)
  const marker = /^<!--\s*@dsCard([^>]*)-->/.exec(preview)
  const attribute = (name) => new RegExp(`${name}="?([^"\\s]+(?: [^"]*)?)"?`).exec(marker?.[1] ?? '')?.[1]
  const preload = [
    '<link rel="stylesheet" href="tokens.css">',
    '<link rel="stylesheet" href="components/bundle.css">',
    `<script src="${REACT}"></script>`,
    `<script src="${REACT_DOM}"></script>`,
    '<script src="components/bundle.js"></script>',
  ].join('')
  const themed = preview.replace(/<html([^>]*)>/, `<html$1 data-theme="${tokens.color.themes[0].id}">`)
  const html = themed.includes('<head>') ? themed.replace('<head>', `<head>${preload}`) : `${preload}${themed}`
  return { html, group: attribute('group') ?? 'Other', height: Number(/height=(\d+)/.exec(marker?.[1] ?? '')?.[1] ?? 120) }
}

function indexHtml() {
  const firstTheme = tokens.color.themes[0].id
  const components = readdirSync(join(root, 'components'), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(root, 'components', entry.name, 'preview.html')))
    .map((entry) => entry.name)
  const bundleOrder = JSON.parse(/@ds-bundle: (\{.*\}) \*\//.exec(read('components/bundle.js'))[1]).components.map((c) => c.name)
  const ordered = [...bundleOrder.filter((name) => components.includes(name)), ...components.filter((name) => !bundleOrder.includes(name) && name !== 'Cover')]

  const frame = (name, { html, height }) =>
    `<iframe title="${escapeHtml(name)}" loading="lazy" style="height:${height}px" srcdoc="${escapeHtml(html)}"></iframe>`
  const summary = (name) => {
    const path = `components/${name}/README.md`
    if (!existsSync(join(root, path))) return ''
    const text = read(path).replace(/^#.*\n+/, '')
    return escapeHtml(text.split(/\n\s*\n/)[0].replace(/\s+/g, ' ').replace(/`/g, ''))
  }

  const swatches = tokens.color.tokens
    .map((token) => {
      const value = typeof token.value === 'string' ? token.value : token.value[firstTheme]
      return `<li><span class="swatch" style="background:${value}"></span><div><code>--${token.name}</code> <span class="value">${value}</span><p>${escapeHtml(token.usage ?? '')}</p></div></li>`
    })
    .join('\n')

  const typeRows = tokens.type.groups
    .map(
      (group) =>
        `<h3>${escapeHtml(group.name)}</h3>\n` +
        group.styles
          .map(
            (style) =>
              `<div class="type-row"><div class="${style.name}${style.name === 'Label' ? ' upper' : ''}">${escapeHtml(style.sample ?? style.name)}</div><p><code>.${style.name}</code> ${length(style.fontSize)} / ${length(style.lineHeight)} · ${style.fontWeight}${style.letterSpacing ? ` · ${length(style.letterSpacing)}` : ''} — ${escapeHtml(style.usage ?? '')}</p></div>`,
          )
          .join('\n'),
    )
    .join('\n')

  const scale = (list, draw) =>
    list.map((token) => `<li>${draw(token)}<div><code>--${token.name}</code> <span class="value">${length(token.value)}</span><p>${escapeHtml(token.usage ?? '')}</p></div></li>`).join('\n')

  const iconGrid = Object.entries(icons)
    .map(([name, paths]) => `<li>${iconSvg(paths, 'currentColor')}<code>${name}</code></li>`)
    .join('\n')

  const byGroup = new Map()
  for (const name of ordered) {
    const framed = framedPreview(name)
    if (!byGroup.has(framed.group)) byGroup.set(framed.group, [])
    byGroup.get(framed.group).push(`<article id="${name}"><h3>${name}</h3><p>${summary(name)}</p>${frame(name, framed)}</article>`)
  }
  const componentSections = [...byGroup].map(([group, cards]) => `<h3 class="group">${escapeHtml(group)}</h3>\n${cards.join('\n')}`).join('\n')
  const cover = existsSync(join(root, 'components/Cover/preview.html')) ? frame('Cover', framedPreview('Cover')) : ''

  return `<!doctype html>
<!-- Generated by build.mjs from tokens.json, icons.json and components/. Do not edit: run node design-system/build.mjs -->
<html lang="en" data-theme="${firstTheme}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(tokens.name)} design system</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${escapeHtml(FONTS_URL)}">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components/bundle.css">
<style>
  body { margin: 0; background: var(--color-paper-bg); color: var(--color-paper-ink); font: 400 15px/21px var(--font-sans); }
  main { max-width: 960px; margin: 0 auto; padding: 0 var(--space-24) 96px; }
  nav.top { position: sticky; top: 0; z-index: 1; display: flex; flex-wrap: wrap; gap: var(--space-20); align-items: center; padding: var(--space-12) var(--space-24); background: var(--color-night-bg); }
  nav.top a { color: var(--color-night-muted); font: 500 12px/16px var(--font-sans); text-decoration: none; }
  nav.top a:hover { color: var(--color-night-text); }
  h2 { margin: 64px 0 var(--space-16); font: 800 30px/32px var(--font-display); letter-spacing: -0.8px; }
  h3 { margin: var(--space-32) 0 var(--space-8); font: 700 20px/24px var(--font-display); letter-spacing: -0.3px; }
  h3.group { color: var(--color-paper-muted); font: 700 11px/14px var(--font-sans); letter-spacing: 1.2px; text-transform: uppercase; }
  p { margin: var(--space-4) 0 0; color: var(--color-paper-muted); font: 400 13px/18px var(--font-sans); max-width: 68ch; }
  code { font: 700 12px/16px var(--font-mono); color: var(--color-paper-ink); }
  .value { color: var(--color-paper-muted); font: 500 12px/16px var(--font-sans); }
  ul { list-style: none; margin: 0; padding: 0; }
  .list li { display: flex; gap: var(--space-16); align-items: flex-start; padding: var(--space-12) 0; border-top: 1px solid var(--color-paper-line); }
  .swatch { flex: none; width: 56px; height: 56px; border-radius: var(--radius-md); border: 1px solid var(--color-paper-line); }
  .type-row { padding: var(--space-16) 0; border-top: 1px solid var(--color-paper-line); }
  .upper { text-transform: uppercase; }
  .bar { flex: none; width: 56px; display: flex; align-items: center; }
  .bar i { display: block; height: 12px; background: var(--color-accent-violet); border-radius: 2px; }
  .corner { flex: none; width: 56px; height: 56px; background: var(--color-night-surface); }
  .icons { display: grid; grid-template-columns: repeat(auto-fill, minmax(96px, 1fr)); gap: var(--space-8); padding: var(--space-20); border-radius: 24px; background: var(--color-night-bg); color: var(--color-night-text); }
  .icons li { display: flex; flex-direction: column; align-items: center; gap: var(--space-8); padding: var(--space-12) 0; }
  .icons code { color: var(--color-night-muted); font: 500 12px/16px var(--font-sans); }
  iframe { display: block; width: 100%; margin-top: var(--space-12); border: 1px solid var(--color-paper-line); border-radius: var(--radius-lg); background: var(--color-night-bg); }
  .cover iframe { margin-top: var(--space-24); border: 0; border-radius: 24px; }
</style>
</head>
<body>
<nav class="top">
  <span class="sq-logo"><svg class="sq-logo__mark" width="30" height="30" viewBox="0 0 30 30" aria-hidden="true"><rect class="sq-logo__tile" width="30" height="30" rx="9"/><path class="sq-logo__glyph" d="M15 7.125L16.95 13.05L22.875 15L16.95 16.95L15 22.875L13.05 16.95L7.125 15L13.05 13.05L15 7.125Z"/></svg><span class="sq-logo__word"><span class="sq-logo__side">side</span><span class="sq-logo__quest">quest</span></span></span>
  <a href="#colors">Colors</a><a href="#type">Type</a><a href="#spacing">Spacing</a><a href="#radius">Radius</a><a href="#icons">Icons</a><a href="#components">Components</a>
</nav>
<main>
<section class="cover">${cover}</section>
<section id="colors"><h2>Colors</h2><ul class="list">
${swatches}
</ul></section>
<section id="type"><h2>Type</h2>
${typeRows}
</section>
<section id="spacing"><h2>Spacing</h2><ul class="list">
${scale(tokens.spacing.tokens, (token) => `<span class="bar"><i style="width:${length(token.value)}"></i></span>`)}
</ul></section>
<section id="radius"><h2>Radius</h2><ul class="list">
${scale(tokens.radius.tokens, (token) => `<span class="corner" style="border-radius:${length(token.value) === '999px' ? '28px' : length(token.value)}"></span>`)}
</ul></section>
<section id="icons"><h2>Icons</h2><ul class="icons">
${iconGrid}
</ul></section>
<section id="components"><h2>Components</h2>
${componentSections}
</section>
</main>
</body>
</html>
`
}

write('tokens.css', tokensCss())
writeIconFiles()
injectIconsIntoBundle()
write('index.html', indexHtml())
console.log(`built: tokens.css, ${Object.keys(icons).length} icon files, the ICONS block of components/bundle.js, index.html`)
