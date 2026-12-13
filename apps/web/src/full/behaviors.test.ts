// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { press } from './behaviors'

/** A screen with the given markup inside the design's frame, as a view renders it. */
function screen(markup: string) {
  document.body.innerHTML = `<div class="sqa">${markup}</div>`
  return (selector: string) => {
    const found = document.querySelector(selector)
    if (!found) throw new Error(`Nothing matches ${selector}`)
    return found
  }
}
const isOn = (el: Element) => el.classList.contains('on')

afterEach(() => {
  document.body.innerHTML = ''
})

describe('pressing a control of a Full app screen', () => {
  it('turns a switch on and off, also from its row', () => {
    const $ = screen('<div class="lr"><span id="label">Quest reminders</span><span class="tg on"><i></i></span></div>')
    expect(press($('.tg'))).toBe(true)
    expect(isOn($('.tg'))).toBe(false)
    expect(press($('#label'))).toBe(true)
    expect(isOn($('.tg'))).toBe(true)
  })

  it('ticks a box that was empty', () => {
    const $ = screen('<div class="rw"><span class="ck"></span><span>I am 16 or older</span></div>')
    press($('.ck'))
    expect(isOn($('.ck'))).toBe(true)
    expect($('.ck').querySelector('svg')).not.toBeNull()
  })

  it('keeps one choice in a group of radios and leaves the other group alone', () => {
    const $ = screen(`
      <div id="a"><div class="rw"><span class="rad on"><i></i></span></div><div class="rw" id="second"><span class="rad"></span><span>Weekly</span></div></div>
      <div id="b"><div class="rw"><span class="rad on"><i></i></span></div><div class="rw"><span class="rad"></span></div></div>`)
    press($('#second span:last-child'))
    expect([...document.querySelectorAll('#a .rad')].map(isOn)).toEqual([false, true])
    expect([...document.querySelectorAll('#b .rad')].map(isOn)).toEqual([true, false])
  })

  it('moves the chosen card along with its radio', () => {
    const $ = screen(`<div class="gr">
      <div class="card sel"><div class="rw"><span class="rad on"><i></i></span></div></div>
      <div class="card" id="other"><div class="rw"><span class="rad"></span></div><p>Chain</p></div></div>`)
    press($('#other p'))
    expect($('#other').classList.contains('sel')).toBe(true)
    expect(document.querySelectorAll('.card.sel')).toHaveLength(1)
  })

  it('moves a segmented control and a filter chip, and leaves a plain label alone', () => {
    const $ = screen(`
      <div class="sg"><span class="on">Scan</span><span id="type">Type the code</span></div>
      <div id="filters"><span class="cp on">All</span><span class="cp" id="near">Near me</span></div>
      <div id="labels"><span class="cp">Weekly</span><span class="cp" id="xp">+50 XP</span></div>`)
    press($('#type'))
    expect(isOn($('#type'))).toBe(true)
    expect(isOn($('.sg span'))).toBe(false)
    press($('#near'))
    expect([...document.querySelectorAll('#filters .cp')].map(isOn)).toEqual([false, true])
    expect(press($('#xp'))).toBe(false)
    expect(isOn($('#xp'))).toBe(false)
  })

  it('shows a typed code in its boxes', () => {
    const $ = screen('<div class="rw"><span class="otp">4</span><span class="otp">8</span><span class="otp on"></span><span class="otp"></span></div>')
    press($('.otp'))
    const field = $('input.sq-code') as HTMLInputElement
    expect(field.value).toBe('48')
    field.value = '2718'
    field.dispatchEvent(new Event('input'))
    expect([...document.querySelectorAll('.otp')].map((box) => box.textContent)).toEqual(['2', '7', '1', '8'])
  })

  it('lights the main action once the whole code is typed', () => {
    const $ = screen('<div class="rw"><span class="otp">4</span><span class="otp"></span></div><a class="bt off" href="/app/setup">Verify</a>')
    press($('.otp'))
    const field = $('input.sq-code') as HTMLInputElement
    const dimmed = () => $('.bt').classList.contains('off')
    field.value = '48'
    field.dispatchEvent(new Event('input'))
    expect(dimmed()).toBe(false)
    field.value = '4'
    field.dispatchEvent(new Event('input'))
    expect(dimmed()).toBe(true)
  })

  it('moves the chosen answer of a quiz', () => {
    const $ = screen('<div><span class="card">Four</span><span class="card sel">Six</span><span class="card" id="eight"><span>Eight</span></span></div>')
    expect(press($('#eight span'))).toBe(true)
    expect([...document.querySelectorAll('.card')].map((c) => c.classList.contains('sel'))).toEqual([false, false, true])
  })

  it('says that a button is simulated, and leaves a link to the router', () => {
    const $ = screen('<button type="button" aria-label="Torch"></button><a href="/app/today"><span id="in-link">Today</span></a>')
    expect(press($('button'))).toBe('Torch: simulated in this demo')
    expect(press($('#in-link'))).toBe(false)
  })
})
