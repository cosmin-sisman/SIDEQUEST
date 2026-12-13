// Quest search by meaning: MediaPipe's text embedder (Universal Sentence Encoder) turns a sentence
// into a point, and sentences that mean the same land close together, whatever words they use. It
// runs on the phone: what the fan types is not sent anywhere. English only.
import loader from '@mediapipe/tasks-text/text_wasm_internal.js?url'
import binary from '@mediapipe/tasks-text/text_wasm_internal.wasm?url'
import type { Embedding, TextEmbedder } from '@mediapipe/tasks-text'

type Reader = { embed: (text: string) => Embedding; similarity: (a: Embedding, b: Embedding) => number }
let reader: Promise<Reader> | undefined

export function loadReader(): Promise<Reader> {
  reader ??= import('@mediapipe/tasks-text')
    .then(async ({ TextEmbedder }) => {
      const embedder: TextEmbedder = await TextEmbedder.createFromOptions(
        { wasmLoaderPath: loader, wasmBinaryPath: binary },
        { baseOptions: { modelAssetPath: '/models/universal_sentence_encoder.tflite' }, l2Normalize: true },
      )
      const known = new Map<string, Embedding>()
      const embed = (text: string) => {
        let point = known.get(text)
        if (!point) known.set(text, (point = embedder.embed(text).embeddings[0]!))
        return point
      }
      return { embed, similarity: (a: Embedding, b: Embedding) => TextEmbedder.cosineSimilarity(a, b) }
    })
    .catch((error: unknown) => {
      reader = undefined
      throw error
    })
  return reader
}
