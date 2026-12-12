import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { quietPoll } from './useLiveUpdates'

describe('quietPoll', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('polls every 5 s once 10 s pass with no message, and stops when one arrives', () => {
    const onPoll = vi.fn()
    const poll = quietPoll({ quietMs: 10_000, everyMs: 5_000, onPoll })

    vi.advanceTimersByTime(9_999)
    expect(onPoll).toHaveBeenCalledTimes(0)
    vi.advanceTimersByTime(1)
    expect(onPoll).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(10_000)
    expect(onPoll).toHaveBeenCalledTimes(3)

    poll.heard()
    vi.advanceTimersByTime(9_999)
    expect(onPoll).toHaveBeenCalledTimes(3)
    vi.advanceTimersByTime(1)
    expect(onPoll).toHaveBeenCalledTimes(4)

    poll.stop()
    vi.advanceTimersByTime(60_000)
    expect(onPoll).toHaveBeenCalledTimes(4)
  })

  it('never polls while messages keep arriving', () => {
    const onPoll = vi.fn()
    const poll = quietPoll({ quietMs: 10_000, everyMs: 5_000, onPoll })
    for (let i = 0; i < 10; i++) {
      vi.advanceTimersByTime(8_000)
      poll.heard()
    }
    expect(onPoll).not.toHaveBeenCalled()
    poll.stop()
  })
})
