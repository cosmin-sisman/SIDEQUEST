// What the controls of the Full app screens do when pressed. The views are the design's markup,
// and a control is told apart by the design's own class: a switch (.tg), a tick box (.ck), one
// choice of several (.rad, a part of .sg, a chip next to a chosen chip), the boxes of a code
// (.otp), one card of several (.card.sel), and a button, which in this demo leads nowhere and says so.
import { full as copy } from '@/copy/full'

const CONTROL = '.tg, .ck, .rad'
const TICK =
  '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'

/** The switch, tick box or radio a press is meant for: the control itself, or the one control of its row. */
function controlAt(target: Element): Element | null {
  const own = target.closest(CONTROL)
  if (own) return own
  if (target.closest('a, button, input, textarea')) return null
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
 * act), a sentence to show when a button took it, and false when the press is not for a control.
 */
export function press(target: Element): boolean | string {
  const box = target.closest('.otp')
  if (box) {
    typeCode(box)
    return true
  }
  const control = controlAt(target)
  if (control?.matches('.tg')) {
    control.classList.toggle('on')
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
  const button = target.closest('button')
  if (button) {
    const label = (button.getAttribute('aria-label') ?? button.textContent ?? '').trim()
    if (/\bcopy\b/i.test(label)) {
      void navigator.clipboard?.writeText(window.location.href)
      return copy.copied
    }
    return copy.simulated(label)
  }
  return false
}
