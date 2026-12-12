// Mock API of the fan: joining and the profile. An example for the other slices' files.
// Shapes follow the specification (§13, `POST /api/users`, `GET /api/me`) until
// @sidequest/contracts lands; then the slice switches the schemas to the contracts.

import { defineHandlers, mockError } from '../registry'

interface MockFan {
  id: string
  nickname: string
  token: string
  points: number
}

export const handlers = defineHandlers({
  'POST /api/users': ({ body, db, emit }) => {
    const nickname = String((body as { nickname?: unknown } | null)?.nickname ?? '').trim()
    if (nickname.length < 2) throw mockError('invalid_nickname', 'A nickname needs at least 2 characters')
    const fans = db.get<MockFan[]>('fans', [])
    const fan: MockFan = { id: `fan_${crypto.randomUUID().slice(0, 8)}`, nickname, token: crypto.randomUUID(), points: 0 }
    db.set('fans', [...fans, fan])
    emit({ type: 'fan_joined' })
    return { user_id: fan.id, token: fan.token }
  },

  'GET /api/me': ({ token, db }) => {
    const fan = db.get<MockFan[]>('fans', []).find((f) => f.token === token)
    if (!fan) throw mockError('unauthorized', 'Join first', 401)
    return { id: fan.id, nickname: fan.nickname, points: fan.points }
  },
})
