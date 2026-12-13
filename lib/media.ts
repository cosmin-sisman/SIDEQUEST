const BASE = process.env.NEXT_PUBLIC_SUPABASE_URL;

/** Public URL of a file in the Supabase Storage `media` bucket. DB `img` columns hold the file name. */
export function media(path: string | null | undefined): string {
  if (!path) return "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
  if (path.startsWith("http") || path.startsWith("/") || path.startsWith("data:")) return path;
  return `${BASE}/storage/v1/object/public/media/${path}`;
}
