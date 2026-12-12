import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearFan, getFan, getStaffKey, setFan, setStaffKey } from './session'

const fan = { id: 'f-1', nickname: 'Mira', token: 'a-token' }

/** A new tab of the same browser: localStorage is shared, sessionStorage starts empty. */
const openNewTab = () => sessionStorage.clear()

describe('the browser session', () => {
  beforeEach(() => {
    localStorage.clear()
    sessionStorage.clear()
  })
  afterEach(() => vi.unstubAllEnvs())

  it('keeps the fan in a new tab against the API, so a scanned QR checks in the same fan', () => {
    vi.stubEnv('VITE_API_MODE', 'http')
    setFan(fan)
    openNewTab()
    expect(getFan()).toEqual(fan)
    clearFan()
    expect(getFan()).toBeNull()
  })

  it('starts a new tab without a fan in mock mode, so one browser plays several fans', () => {
    vi.stubEnv('VITE_API_MODE', 'mock')
    setFan(fan)
    expect(getFan()).toEqual(fan)
    openNewTab()
    expect(getFan()).toBeNull()
  })

  it('never carries a staff key to a new tab', () => {
    vi.stubEnv('VITE_API_MODE', 'http')
    setStaffKey('station', 'station-key-example')
    openNewTab()
    expect(getStaffKey('station')).toBeNull()
  })
})
