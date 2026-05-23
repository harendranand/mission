// Custom next/image loader for static export (output: "export").
// The default loader does NOT prepend basePath when images are unoptimized,
// which breaks every local image on GitHub Pages (served under /mission/).
// This loader prepends basePath to local paths and passes remote URLs
// (e.g. YouTube thumbnails) through unchanged.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({ src }: { src: string }) {
  if (/^https?:\/\//.test(src)) return src;
  return `${basePath}${src}`;
}
