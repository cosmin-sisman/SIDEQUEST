// The phone's flash in the shared moment: on at the moment's first second, off at its last. Steady,
// never blinking (photosensitive fans). Browsers only give the flash through the camera, so joining
// asks for the camera; no picture is taken, shown or sent, and the camera closes when the moment ends.
import { useEffect, useRef, useState } from 'react'

/** `asking` while the camera prompt is open; `none`: this phone or browser keeps its flash, the screen is the light. */
export type FlashState = 'off' | 'asking' | 'ready' | 'on' | 'none'


const setTorch = (track: MediaStreamTrack, on: boolean) => track.applyConstraints({ advanced: [{ torch: on } as MediaTrackConstraintSet] })

/** Only phones and tablets have one worth asking for. */
export const mayHaveFlash = () => window.matchMedia('(pointer: coarse)').matches && navigator.mediaDevices?.getUserMedia !== undefined

export function useFlash(startsAt: string | undefined, endsAt: string | undefined) {
  const [state, setState] = useState<FlashState>('off')
  const track = useRef<MediaStreamTrack | null>(null)
  const release = () => {
    track.current?.stop() // Stopping the camera also puts the flash out.
    track.current = null
  }
  useEffect(() => release, [])

  useEffect(() => {
    if (state !== 'ready' || !startsAt) return undefined
    const timer = setTimeout(
      () => {
        if (!track.current) return
        setTorch(track.current, true).then(
          () => setState('on'),
          () => {
            release()
            setState('none')
          },
        )
      },
      Math.max(0, Date.parse(startsAt) - Date.now()),
    )
    return () => clearTimeout(timer)
  }, [state, startsAt])

  useEffect(() => {
    if ((state !== 'ready' && state !== 'on') || !endsAt) return undefined
    const timer = setTimeout(
      () => {
        release()
        setState('off')
      },
      Math.max(0, Date.parse(endsAt) - Date.now()),
    )
    return () => clearTimeout(timer)
  }, [state, endsAt])

  /** Call it from the fan's tap: the browser only asks for the camera then. */
  const prepare = async () => {
    setState('asking')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false })
      const camera = stream.getVideoTracks()[0] ?? null
      track.current = camera
      if (endsAt && Date.now() > Date.parse(endsAt)) throw new Error('The moment is over')
      if (!(camera?.getCapabilities?.() as { torch?: boolean } | undefined)?.torch) throw new Error('No flash on this camera')
      setState('ready')
    } catch {
      release()
      setState('none')
    }
  }
  return { state, prepare }
}
