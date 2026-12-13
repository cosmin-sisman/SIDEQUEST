// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { press, runCountdowns } from './behaviors'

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

describe('the countdowns of a Full app screen', () => {
  it('count down once a second in the shape the design wrote them, stop at zero, and leave a clock time alone', () => {
    vi.useFakeTimers()
    document.body.innerHTML = '<div class="sqa"><span id="quiz">0:09</span><span id="live">Starts in 0:41</span><span id="event">01:16:22</span><span id="clock">22:40</span></div>'
    const text = (id: string) => document.getElementById(id)?.textContent
    const stop = runCountdowns(document.body)
    vi.advanceTimersByTime(3000)
    expect([text('quiz'), text('live'), text('event'), text('clock')]).toEqual(['0:06', 'Starts in 0:38', '01:16:19', '22:40'])
    vi.advanceTimersByTime(20_000)
    expect(text('quiz')).toBe('0:00')
    stop()
    vi.advanceTimersByTime(5000)
    expect(text('live')).toBe('Starts in 0:18')
    vi.useRealTimers()
  })
})

describe('the picks of a Full app screen', () => {
  it('moves the ring to the pressed colour and gives the large avatar that colour', () => {
    document.body.innerHTML = `<div class="sqa"><div class="rw"><span class="av" id="large" style="background: lime">A</span><div class="col"><div class="rw">
      <span class="av ring" style="background: lime">A</span><span class="av" id="sky" style="background: skyblue"></span><span class="av" style="background: gold"></span></div></div></div></div>`
    const sky = document.getElementById('sky')!
    expect(press(sky)).toBe(true)
    expect(sky.classList.contains('ring')).toBe(true)
    expect(sky.textContent).toBe('A')
    expect(document.querySelectorAll('.ring')).toHaveLength(1)
    expect(document.getElementById('large')!.style.background).toBe('skyblue')
  })

  it('picks and drops a photo tile, and the action counts the picks', () => {
    const tile = (id: string, picked: boolean) => `<div class="ph" id="${id}"><img alt=""><span class="dsp">${id}</span>${picked ? '<span></span><span class="it"></span>' : ''}</div>`
    document.body.innerHTML = `<div class="sqa"><div class="gr">${tile('coffee', true)}${tile('art', true)}${tile('running', false)}${tile('markets', false)}</div><a class="bt" href="/app/connect">Continue with 2 picked</a></div>`
    const action = () => document.querySelector('.bt')!.textContent
    press(document.querySelector('#running img')!)
    expect(document.querySelectorAll('#running > span')).toHaveLength(3)
    expect(action()).toBe('Continue with 3 picked')
    press(document.querySelector('#coffee .dsp')!)
    expect(document.querySelectorAll('#coffee > span')).toHaveLength(1)
    expect(action()).toBe('Continue with 2 picked')
  })

  it('shows the outcome of a button that has one, and lets it rest', () => {
    document.body.innerHTML = '<div class="sqa"><button type="button" class="bt sm">Allow</button></div>'
    const button = document.querySelector('button')!
    expect(press(button)).toBe('Allowed')
    expect(button.textContent).toBe('Allowed')
    expect(button.classList.contains('off')).toBe(true)
  })
})

describe('what is drawn to be pressed and leads nowhere', () => {
  it('moves the mark of the console tabs, and says so for a drawn button, an underlined word and a row with an arrow', () => {
    document.body.innerHTML = `<div class="sqa">
      <div class="ctabs"><span class="ctab on">Overview</span><span class="ctab" id="proofs">Proofs</span></div>
      <span class="bt" id="drawn">Export</span><span class="u" id="terms">Terms</span>
      <div class="lr" id="row"><span id="row-text">Language</span><svg><path d="M9 5l7 7-7 7"></path></svg></div>
      <div class="lr"><span id="plain">Version 2.4</span></div>
      <a class="lr" href="/app/help"><span id="linked">Help</span><svg><path d="M9 5l7 7-7 7"></path></svg></a></div>`
    const at = (id: string) => document.getElementById(id)!
    expect(press(at('proofs'))).toBe(true)
    expect(at('proofs').classList.contains('on')).toBe(true)
    expect(press(at('drawn'))).toBe('Export: simulated in this demo')
    expect(press(at('terms'))).toBe('Terms: simulated in this demo')
    expect(press(at('row-text'))).toBe('Language: simulated in this demo')
    expect(press(at('plain'))).toBe(false)
    expect(press(at('linked'))).toBe(false)
  })
})

describe('a door of the streak calendar and a row that opens a screen', () => {
  it("opens today's door, says when a later one opens, and names the screen of a row that has one", () => {
    document.body.innerHTML = `<div class="sqa"><span class="door now" id="today">13</span><span class="door lock" id="later">14</span>
      <div class="lr" id="terms"><span>Terms and privacy policy</span><svg><path d="M9 5l7 7-7 7"></path></svg></div></div>`
    const at = (id: string) => document.getElementById(id)!
    expect(press(at('today'))).toBe('Door opened. Your streak holds.')
    expect(at('today').className).toBe('door done')
    expect(press(at('later'))).toBe('This door opens on its day.')
    expect(press(at('terms'))).toEqual({ open: 'privacy' })
  })
})

describe('what the review of the controls found', () => {
  it('tells a screen reader what a pressed switch shows', () => {
    document.body.innerHTML = '<div class="sqa"><div class="lr"><span>Quest reminders</span><span class="tg on" role="switch" aria-checked="true"><i></i></span></div></div>'
    const control = document.querySelector('.tg')!
    press(control)
    expect(control.getAttribute('aria-checked')).toBe('false')
  })

  it('answers for an underlined word in a row with a tick box, and leaves the box as it was', () => {
    document.body.innerHTML = '<div class="sqa"><div class="rw"><span class="ck on"></span><span>I agree to the <span class="u" id="terms">Terms</span></span></div></div>'
    expect(press(document.getElementById('terms')!)).toBe('Terms: simulated in this demo')
    expect(document.querySelector('.ck')!.classList.contains('on')).toBe(true)
  })

  it('lets a button that showed its outcome rest', () => {
    document.body.innerHTML = '<div class="sqa"><button type="button" class="bt sm">Allow</button></div>'
    const button = document.querySelector('button')!
    expect(press(button)).toBe('Allowed')
    expect(press(button)).toBe(true)
    expect(button.textContent).toBe('Allowed')
  })

  it('does not take the names on a grid of photos for picks', () => {
    const tile = (name: string) => `<div class="ph"><img alt=""><span class="b f12" id="${name}">${name}</span></div>`
    document.body.innerHTML = `<div class="sqa"><div class="gr">${['Tulip', 'Violet', 'Fern', 'Moss'].map(tile).join('')}</div></div>`
    expect(press(document.getElementById('Violet')!)).toBe(false)
    expect(document.getElementById('Violet')!.textContent).toBe('Violet')
  })

  it('picks a photo tile again after every tile was dropped', () => {
    const tile = (id: string, picked: boolean) => `<div class="ph" id="${id}"><img alt=""><span class="dsp">${id}</span>${picked ? '<span></span><span class="it"></span>' : ''}</div>`
    document.body.innerHTML = `<div class="sqa"><div class="gr">${tile('coffee', true)}${tile('art', false)}${tile('running', false)}${tile('markets', false)}</div><a class="bt" href="/app/connect">Continue with 1 picked</a></div>`
    press(document.querySelector('#coffee img')!)
    expect(document.querySelector('.bt')!.textContent).toBe('Continue with 0 picked')
    press(document.querySelector('#art img')!)
    expect(document.querySelectorAll('#art > span.it')).toHaveLength(1)
    expect(document.querySelector('.bt')!.textContent).toBe('Continue with 1 picked')
  })

  it('leaves a card alone when its only arrow belongs to a link inside it, and says so for a link to nowhere', () => {
    document.body.innerHTML = `<div class="sqa"><div class="card"><span id="text">Ioana finished City murals</span><a href="/app/friends">Leaderboard<svg><path d="M9 5l7 7-7 7"></path></svg></a></div>
      <a href="#" id="all">All 88</a></div>`
    expect(press(document.getElementById('text')!)).toBe(false)
    expect(press(document.getElementById('all')!)).toBe('All 88: simulated in this demo')
  })
})
