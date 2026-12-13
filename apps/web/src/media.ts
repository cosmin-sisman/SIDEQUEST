/**
 * Fans' photos and clips for UGC missions (F18).
 *
 * - **http mode:** `POST /api/media` with the raw file and the fan token; served at `/api/media/<id>`.
 * - **mock mode:** the file stays in this browser, as a Blob in IndexedDB keyed by its id; shown
 *   through an object URL. The event log (localStorage) only ever holds the id.
 */
import { useEffect, useState } from 'react'
import { apiMode } from '@/api/client'
import { apiBaseUrl } from '@/api/http'
import { ApiError, toApiError } from '@/api/transport'
import { getFan } from '@/session'
import { surface } from '@/surface'

/** The API's cap (apps/api/src/media.ts); the live app's host refuses a body over 4.5 MB before it. */
const MAX_MB = surface ? 4 : 25
export const MEDIA_MAX_BYTES = MAX_MB * 1024 * 1024

const DB_NAME = 'sq-media'
const STORE = 'files'

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => request.result.createObjectStore(STORE)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function withStore<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await openDb()
  try {
    return await new Promise<T>((resolve, reject) => {
      const request = run(db.transaction(STORE, mode).objectStore(STORE))
      request.onsuccess = () => resolve(request.result)
      request.onerror = () => reject(request.error)
    })
  } finally {
    db.close()
  }
}

const LONG_SIDE = 1_920
/** The same photo, small enough to send; as it was when the browser cannot read it. */
async function shrink(photo: Blob): Promise<Blob> {
  const bitmap = await createImageBitmap(photo).catch(() => null)
  if (!bitmap) return photo
  const scale = Math.min(1, LONG_SIDE / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob ?? photo), 'image/jpeg', 0.85))
}

/** Stores the file and answers its id. Refuses what is neither an image nor a video, or too big. */
export async function uploadMedia(original: Blob): Promise<string> {
  if (!/^(image|video)\//.test(original.type)) throw new ApiError('bad_media', 'Choose a photo or a video.', 400)
  const file = original.size > MEDIA_MAX_BYTES && original.type.startsWith('image/') ? await shrink(original) : original
  if (file.size > MEDIA_MAX_BYTES) throw new ApiError('bad_media', `The file is over ${MAX_MB} MB. Try a shorter clip.`, 413)

  if (apiMode === 'mock') {
    const mediaId = crypto.randomUUID()
    await withStore('readwrite', (store) => store.put(file, mediaId))
    return mediaId
  }

  const headers: Record<string, string> = { 'content-type': file.type, accept: 'application/json' }
  const token = getFan()?.token
  if (token) headers.authorization = `Bearer ${token}`
  let response: Response
  try {
    response = await fetch(`${apiBaseUrl}/api/media`, { method: 'POST', headers, body: file })
  } catch {
    throw new ApiError('network', 'The server could not be reached', 0)
  }
  const json: unknown = await response.json().catch(() => null)
  if (!response.ok) throw toApiError(response.status, json)
  const mediaId = (json as { mediaId?: unknown } | null)?.mediaId
  if (typeof mediaId !== 'string') throw new ApiError('bad_response', 'The upload answered without an id', response.status)
  return mediaId
}

/**
 * A URL for `<img src>` / `<video src>`: the API's address in http mode; in mock mode an object
 * URL of the stored Blob (revoked on unmount), `undefined` until it is read or when it is missing.
 */
export function useMediaSrc(mediaId: string | null | undefined): string | undefined {
  const [src, setSrc] = useState<string | undefined>(() =>
    mediaId && apiMode === 'http' ? `${apiBaseUrl}/api/media/${mediaId}` : undefined,
  )
  useEffect(() => {
    if (!mediaId) {
      setSrc(undefined)
      return
    }
    if (apiMode === 'http') {
      setSrc(`${apiBaseUrl}/api/media/${mediaId}`)
      return
    }
    let url: string | undefined
    let live = true
    setSrc(undefined)
    withStore<Blob | undefined>('readonly', (store) => store.get(mediaId) as IDBRequest<Blob | undefined>)
      .then((blob) => {
        if (!live || !blob) return
        url = URL.createObjectURL(blob)
        setSrc(url)
      })
      .catch(() => undefined)
    return () => {
      live = false
      if (url) URL.revokeObjectURL(url)
    }
  }, [mediaId])
  return src
}

/** A clip's length in seconds, read by the browser; `null` when it cannot tell. */
export function readDuration(file: Blob): Promise<number | null> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)
    const video = document.createElement('video')
    video.preload = 'metadata'
    const done = (value: number | null) => {
      URL.revokeObjectURL(url)
      resolve(value)
    }
    const read = () => (Number.isFinite(video.duration) ? Math.round(video.duration * 10) / 10 : null)
    video.onloadedmetadata = () => {
      if (read() !== null) return done(read())
      // A WebM from MediaRecorder has no length in its header: seeking far makes the browser find it.
      video.ondurationchange = () => {
        if (read() !== null) done(read())
      }
      video.currentTime = Number.MAX_SAFE_INTEGER
      window.setTimeout(() => done(read()), 3000)
    }
    video.onerror = () => done(null)
    video.src = url
  })
}
