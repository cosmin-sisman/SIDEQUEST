// Uploads supabase/seed/img/* to the public `media` bucket (file name = storage path).
// Run: node --env-file=.env.local scripts/seed-media.mjs
import { createClient } from "@supabase/supabase-js";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const dir = path.resolve("supabase/seed/img");
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });
export async function seedMedia() {
  const files = (await readdir(dir)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  let n = 0;
  for (const f of files) {
    const body = await readFile(path.join(dir, f));
    const type = f.endsWith(".png") ? "image/png" : f.endsWith(".webp") ? "image/webp" : "image/jpeg";
    const { error } = await sb.storage.from("media").upload(f, body, { contentType: type, upsert: true, cacheControl: "31536000" });
    if (error) console.error("media", f, error.message);
    else n++;
  }
  console.log(`media: ${n}/${files.length} files in Storage`);
  return files;
}
if (process.argv[1] && process.argv[1].endsWith("seed-media.mjs")) await seedMedia();
