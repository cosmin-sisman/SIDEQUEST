import { aurora } from '@sidequest/content'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { densityState, ZoneMap } from './ZoneMap'

const count = (html: string, needle: string) => html.split(needle).length - 1

describe('ZoneMap', () => {
  it('draws a circle per zone and each alley with its walking minutes', () => {
    const html = renderToStaticMarkup(<ZoneMap festival={aurora} theme="night" />)
    expect(count(html, 'class="zmap__disc"')).toBe(7)
    expect(count(html, 'class="zmap__alley"')).toBe(11)
    expect(html).toContain('>2 min<') // D–E
    expect(html).toContain('Pulse stand')
    expect(html).toContain('Forest Stage QR')
    expect(count(html, 'zmap__zone--neutral')).toBe(7)
  })

  it('colours zones by the density bands and marks the fan zone', () => {
    const rho = new Map([
      ['A', 0.39],
      ['D', 0.4],
      ['C', 0.86],
    ])
    const html = renderToStaticMarkup(<ZoneMap festival={aurora} rho={rho} highlightZoneId="D" theme="paper" />)
    expect(html).toContain('zmap__zone zmap__zone--free"')
    expect(html).toContain('zmap__zone zmap__zone--busy zmap__zone--here')
    expect(html).toContain('zmap__zone zmap__zone--full"')
    expect(count(html, 'You are here')).toBe(1)
    expect(html).toContain('>86%<')
  })

  it('uses the 40% and 85% thresholds', () => {
    expect([0, 0.399, 0.4, 0.85, 0.851].map(densityState)).toEqual(['free', 'free', 'busy', 'busy', 'full'])
  })
})
