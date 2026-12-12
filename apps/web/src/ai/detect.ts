// The object recogniser on the fan's phone (photo quests): MediaPipe's EfficientDet-Lite0, trained
// on COCO. It knows about 80 kinds of object ("cup", "bottle", "backpack"); never a brand, never who
// is in the picture. The photo is read here, in the browser; nothing is sent anywhere to be recognised.
// The library and the model load the first time a photo is checked.
import loader from '@mediapipe/tasks-vision/vision_wasm_internal.js?url'
import binary from '@mediapipe/tasks-vision/vision_wasm_internal.wasm?url'
import type { ObjectDetector } from '@mediapipe/tasks-vision'

export type Found = { label: string; score: number; box: { x: number; y: number; width: number; height: number } }

let detector: Promise<ObjectDetector> | undefined

export function loadDetector(): Promise<ObjectDetector> {
  detector ??= import('@mediapipe/tasks-vision')
    .then(({ ObjectDetector }) =>
      ObjectDetector.createFromOptions(
        { wasmLoaderPath: loader, wasmBinaryPath: binary },
        { baseOptions: { modelAssetPath: '/models/efficientdet_lite0.tflite' }, runningMode: 'IMAGE', scoreThreshold: 0.2, maxResults: 8 },
      ),
    )
    .catch((error: unknown) => {
      detector = undefined // The next photo tries again: the first failure is usually the signal.
      throw error
    })
  return detector
}

/** What is in the picture, surest first; boxes as fractions of its width and height. */
export async function detectObjects(image: HTMLCanvasElement): Promise<Found[]> {
  const { detections } = (await loadDetector()).detect(image)
  return detections
    .flatMap(({ categories, boundingBox }) => {
      const best = categories[0]
      if (!best || !boundingBox) return []
      const box = {
        x: boundingBox.originX / image.width,
        y: boundingBox.originY / image.height,
        width: boundingBox.width / image.width,
        height: boundingBox.height / image.height,
      }
      return [{ label: best.categoryName, score: best.score, box }]
    })
    .sort((a, b) => b.score - a.score)
}
