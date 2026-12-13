// What the controls of the Full app screens do when pressed. The views are the design's markup,
// and a control is told apart by the design's own class: a switch (.tg), a tick box (.ck), one
// choice of several (.rad, a part of .sg, a chip next to a chosen chip), the boxes of a code
// (.otp), one card of several (.card.sel), a colour dot, a photo tile of a pick of many, and a
// button: one with a clear outcome shows it, any other says the demo only simulates it.
import { full as copy } from '@/copy/full'

const CONTROL = '.tg, .ck, .rad'
const TICK =
  '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'

/** The switch, tick box or radio a press is meant for: the control itself, or the one control of its row. */
function controlAt(target: Element): Element | null {
  const own = target.closest(CONTROL)
  if (own) return own
  // An underlined word in a row (the terms next to a tick box) answers for itself, further down.
  if (target.closest('a, button, input, textarea, .u')) return null
  for (let el: Element | null = target; el && !el.classList.contains('sqa'); el = el.parentElement) {
    if (el.matches('.lr, .rw')) {
      const own = [...el.children].filter((child) => child.matches(CONTROL))
      if (own.length) return own.length === 1 ? (own[0] ?? null) : null
    }
    // A whole card is pressed only for a choice (a card per option), never for a switch inside it.
    if (el.matches('.card')) {
      const radios = el.querySelectorAll('.rad')
      return radios.length === 1 ? (radios[0] ?? null) : null
    }
  }
  return null
}

/** Chooses one radio of its group: the nearest part of the screen that holds more than one. */
function choose(radio: Element) {
  let group: Element = radio
  while (group.parentElement && !group.classList.contains('sqa') && group.querySelectorAll('.rad').length < 2) group = group.parentElement
  const cards = [...group.querySelectorAll('.card.sel')]
  for (const other of group.querySelectorAll('.rad')) other.classList.toggle('on', other === radio)
  if (!radio.querySelector('i')) radio.append(document.createElement('i'))
  const card = radio.closest('.card')
  if (cards.length && card && group.contains(card) && card !== group) {
    for (const other of cards) other.classList.remove('sel')
    card.classList.add('sel')
  }
}

/** Typing into the boxes of a code: one field over the row takes the keys and the boxes show them. */
function typeCode(box: Element) {
  const row = box.parentElement
  if (!row) return
  const boxes = [...row.children].filter((child) => child.classList.contains('otp'))
  let field = row.querySelector<HTMLInputElement>('input.sq-code')
  if (!field) {
    const input = document.createElement('input')
    input.className = 'sq-code'
    input.autocomplete = 'one-time-code'
    input.setAttribute('aria-label', copy.code)
    input.maxLength = boxes.length
    input.value = boxes.map((b) => b.textContent ?? '').join('')
    if (/^\d*$/.test(input.value)) input.inputMode = 'numeric'
    input.addEventListener('input', () => {
      const typed = input.value.replace(/[^0-9A-Za-z]/g, '').toUpperCase().slice(0, boxes.length)
      input.value = typed
      boxes.forEach((b, i) => {
        b.textContent = typed[i] ?? ''
        b.classList.toggle('on', i === Math.min(typed.length, boxes.length - 1))
      })
      // The screen's main action waits, dimmed, for the whole code.
      for (const action of row.closest('.sqa')?.querySelectorAll('.bt.off, .bt[data-waits]') ?? []) {
        action.setAttribute('data-waits', '')
        action.classList.toggle('off', typed.length < boxes.length)
      }
    })
    row.append(input)
    field = input
  }
  field.focus()
}

/**
 * Acts on a press. Returns true when a control took it (a link around the control must not also
 * act), a sentence to show when a button took it, the screen to open when a row leads to one, and
 * false when the press is not for a control.
 */
export function press(target: Element): boolean | string | { open: string } {
  const box = target.closest('.otp')
  if (box) {
    typeCode(box)
    return true
  }
  const control = controlAt(target)
  if (control?.matches('.tg')) {
    // What is drawn and what a screen reader is told stay the same.
    control.setAttribute('aria-checked', String(control.classList.toggle('on')))
    return true
  }
  if (control?.matches('.ck')) {
    control.classList.toggle('on')
    if (!control.querySelector('svg')) control.innerHTML = TICK
    return true
  }
  if (control) {
    choose(control)
    return true
  }
  // One of several cards is the chosen one (the answers of a quiz): choosing another moves the mark.
  const card = target.closest('.card')
  if (card?.parentElement && !target.closest('a, button')) {
    const cards = [...card.parentElement.children].filter((c) => c.matches('.card'))
    if (cards.length > 1 && cards.filter((c) => c.classList.contains('sel')).length === 1) {
      for (const other of cards) other.classList.toggle('sel', other === card)
      return true
    }
  }
  const part = target.closest('.sg > span')
  if (part?.parentElement) {
    for (const other of part.parentElement.children) other.classList.toggle('on', other === part)
    return true
  }
  const chip = target.closest('span.cp')
  const chips = chip?.parentElement ? [...chip.parentElement.children].filter((c) => c.matches('span.cp')) : []
  const chosen = chips.filter((c) => c.classList.contains('on'))
  if (chip && chips.length > 1 && chosen.length) {
    // One chosen chip is a filter (choosing another moves it); several are a pick of many.
    if (chosen.length === 1) for (const other of chips) other.classList.toggle('on', other === chip)
    else chip.classList.toggle('on')
    return true
  }
  // A colour for the profile: the ring moves to the pressed dot and the large avatar takes its colour.
  const dot = target.closest<HTMLElement>('span.av')
  const dots = dot?.parentElement ? [...dot.parentElement.children].filter((c): c is HTMLElement => c.matches('span.av')) : []
  const ringed = dots.find((d) => d.classList.contains('ring'))
  if (dot && ringed && dots.length > 2) {
    const letter = ringed.textContent
    for (const other of dots) {
      other.classList.toggle('ring', other === dot)
      other.textContent = other === dot ? letter : ''
    }
    for (let el = dot.parentElement; el && !el.classList.contains('sqa'); el = el.parentElement) {
      const large = [...el.children].find((c): c is HTMLElement => c.matches('.av') && !dots.includes(c as HTMLElement))
      if (large) {
        large.style.background = dot.style.background
        break
      }
    }
    return true
  }
  // A pick of many photo tiles (the tastes): a picked tile carries a frame and a tick, which a
  // pressed tile gains or loses; the action under them counts the picks.
  const tile = target.closest('div.ph')
  const tiles = tile?.parentElement?.matches('.gr') ? [...tile.parentElement.children].filter((c) => c.matches('div.ph')) : []
  const marks = (t: Element) => [...t.children].filter((c) => c.matches('span:not(.dsp)'))
  const grid = tile?.parentElement
  // A pick is told by the design's tick (span.it); a name on a photo (the plants of a team quest)
  // is not one. The frame and the tick are kept for the grid from its first press, so every tile
  // can be dropped and any picked again.
  const picked = tiles.find((t) => [...t.children].some((c) => c.matches('span.it')))
  if (grid && picked && !PICK_MARKS.has(grid)) PICK_MARKS.set(grid, marks(picked).map((mark) => mark.cloneNode(true) as Element))
  const kept = grid && PICK_MARKS.get(grid)
  if (tile && kept && tiles.length > 3 && !target.closest('a')) {
    if (marks(tile).length) for (const mark of marks(tile)) mark.remove()
    else for (const mark of kept) tile.append(mark.cloneNode(true))
    const count = tiles.filter((t) => marks(t).length).length
    for (const action of tile.closest('.sqa')?.querySelectorAll('.bt') ?? []) {
      if (/\b\d+ picked\b/.test(action.textContent ?? '')) action.textContent = (action.textContent ?? '').replace(/\d+ picked/, `${count} picked`)
    }
    return true
  }
  const button = target.closest('button')
  if (button) {
    // A button that already showed its outcome rests: a second press does nothing.
    if (button.dataset.done !== undefined) return true
    const label = (button.getAttribute('aria-label') ?? button.textContent ?? '').trim()
    if (/\bcopy\b/i.test(label)) {
      // "Copy the link" copies this page's address; any other copies what the button stands by
      // (the hashtag chip or the field before it, the code of its card).
      const beside = button.previousElementSibling ?? button.closest('.card')?.querySelector('.code, .mono')
      const link = /\blink\b/i.test(label) || !beside?.textContent?.trim()
      void navigator.clipboard?.writeText(link ? window.location.href : (beside?.textContent ?? '').trim())
      return link ? copy.copied : copy.copiedText
    }
    // A button with one clear outcome shows it and rests; any other says the demo only simulates it.
    const done = copy.done[label as keyof typeof copy.done]
    if (!done) return copy.simulated(label)
    if (button.textContent?.trim() === label) {
      const text = [...button.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim() === label)
      if (text) text.textContent = done
      button.classList.add('off')
      button.dataset.done = ''
    }
    return done
  }
  // The tabs over a page of the console: the mark moves to the pressed one.
  const tab = target.closest('.ctab')
  if (tab?.parentElement && !tab.matches('a')) {
    for (const other of tab.parentElement.children) other.classList.toggle('on', other === tab)
    return true
  }
  // A door of the streak calendar: today's opens, a later one says when.
  const door = target.closest('.door')
  if (door) {
    if (door.classList.contains('lock')) return copy.doorLocked
    return door.classList.replace('now', 'done') ? copy.doorOpened : true
  }
  // Whatever else is drawn as something to press and is no link in the design: a drawn button, an
  // underlined word, a row or a card with an arrow. A few have one screen they plainly open; the
  // rest say that the demo simulates them.
  // A link the design drew with no screen behind it (href="#") says so; the browser does not follow it.
  const nowhere = target.closest('a[href="#"]')
  if (nowhere) return copy.simulated((nowhere.textContent ?? '').trim().slice(0, 40))
  if (target.closest('a, input, textarea')) return false
  const drawn = target.closest('.bt, .ib, .u') ?? [...ancestors(target)].find((el) => el.matches('.lr, .card') && ownsArrow(el))
  if (!drawn) return false
  const label = (drawn.getAttribute('aria-label') ?? drawn.textContent ?? '').trim()
  const opens = Object.entries(OPENS).find(([start]) => label.startsWith(start))
  return opens ? { open: opens[1] } : copy.simulated(label.slice(0, 40))
}

/** The rows the design draws with an arrow and no link, and the screen each plainly opens. */
const OPENS: Record<string, string> = {
  'Terms and privacy policy': 'privacy',
  'The Blue Heron mural': 'map',
  'Paper Boats mural': 'map',
  'Why was my photo sent to review': 'outcome/review',
}

/** The frame and the tick of a picked photo tile, for each grid of tiles. */
const PICK_MARKS = new WeakMap<Element, Element[]>()

/** The arrow at the end of a row that opens something. */
const ARROW = 'path[d="M9 5l7 7-7 7"]'
/** A row or a card is drawn to be pressed when an arrow is its own: not that of a link, a button or a row inside it. */
const ownsArrow = (el: Element) => [...el.querySelectorAll(ARROW)].some((arrow) => !arrow.closest('a, button') && arrow.closest('.lr, .card') === el)
function* ancestors(el: Element) {
  for (let at: Element | null = el; at && !at.classList.contains('sqa'); at = at.parentElement) yield at
}

/** The texts of the design that are a countdown: a code that expires, a quiz question, a live moment about to start. */
const COUNTDOWNS = new Set(['0:24', '0:09', '00:41', 'Starts in 0:41', '0:22', '1:12', 'closes in 14:32', '04:12', '01:16:22'])
const TIME = /\d{1,2}(?::\d{2}){1,2}/

/** A time as the design wrote it (1:12, 00:41, 01:16:22), for a number of seconds. */
function shownLike(like: string, seconds: number): string {
  const widths = like.split(':').map((part) => part.length)
  const parts = widths.length === 3 ? [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60] : [Math.floor(seconds / 60), seconds % 60]
  return parts.map((value, index) => String(value).padStart(widths[index] ?? 2, '0')).join(':')
}

/**
 * Makes the countdowns under `root` count: once a second each goes down by one and stops at zero.
 * A screen that opens later is picked up on the next second. Returns how to stop.
 */
export function runCountdowns(root: Element): () => void {
  const left = new Map<Text, number>()
  const timer = setInterval(() => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node as Text
      const shown = TIME.exec(text.data)?.[0]
      if (shown && !left.has(text) && COUNTDOWNS.has(text.data)) left.set(text, shown.split(':').reduce((total, part) => total * 60 + Number(part), 0))
    }
    for (const [text, seconds] of left) {
      if (!text.isConnected) left.delete(text)
      else if (seconds > 0) {
        left.set(text, seconds - 1)
        text.data = text.data.replace(TIME, (shown) => shownLike(shown, seconds - 1))
      }
    }
  }, 1000)
  return () => clearInterval(timer)
}
