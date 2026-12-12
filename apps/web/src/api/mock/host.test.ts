import { JoinResponse, MeResponse } from '@sidequest/contracts'
import { beforeEach, describe, expect, it } from 'vitest'
import { api, ApiError } from '@/api/client'
import { setFan } from '@/session'
import { LOG_KEY, mockApp } from './host'

beforeEach(() => {
  localStorage.clear()
  sessionStorage.clear()
})

describe('the mock host', () => {
  it('joins a fan through the domain and authenticates the token it returns', async () => {
    const joined = await api.post('/api/users', { nickname: 'Mara Test' }, JoinResponse)
    setFan({ id: joined.fan.id, nickname: joined.fan.nickname, token: joined.token })

    const me = await api.get('/api/me', MeResponse)
    expect(me).toEqual({ id: joined.fan.id, nickname: 'Mara Test', points: 0 })

    const log = JSON.parse(localStorage.getItem(LOG_KEY)!) as { seq: number; type: string }[]
    expect(log.map((e) => e.type)).toEqual(['clock_set', 'fan_joined'])
    expect(log.map((e) => e.seq)).toEqual([1, 2])
  })

  it('refuses an unknown token with the API error shape', async () => {
    setFan({ id: 'fan_x', nickname: 'Nobody', token: 'not-a-token' })
    const error = await api.get('/api/me', MeResponse).catch((e: unknown) => e)
    expect(error).toBeInstanceOf(ApiError)
    expect(error).toMatchObject({ code: 'unauthorized', status: 401 })
  })

  it('seeds the clock once, even when the log is read twice while empty', async () => {
    await mockApp().state()
    await mockApp().state()
    const log = JSON.parse(localStorage.getItem(LOG_KEY)!) as { type: string }[]
    expect(log.filter((e) => e.type === 'clock_set')).toHaveLength(1)
  })
})
