import type { ImageLoaderProps } from "next/image"

// ── Cloudinary URL detection ──

const CLOUDINARY_REGEX = /^https?:\/\/res\.cloudinary\.com\/([^/]+)\/image\/upload\//

/**
 * Returns true if the URL is a Cloudinary image upload URL.
 */
export function isCloudinaryUrl(src: string): boolean {
  return CLOUDINARY_REGEX.test(src)
}

// ── Transformation injection ──

/**
 * Injects Cloudinary delivery transformations into an existing Cloudinary
 * upload URL **without** corrupting version segments, folders, public IDs,
 * or file extensions.
 *
 * Input:
 *   https://res.cloudinary.com/<cloud>/image/upload/v1786354910/school-website/img.jpg
 *
 * Output:
 *   https://res.cloudinary.com/<cloud>/image/upload/f_auto,q_auto,w_750/v1786354910/school-website/img.jpg
 *
 * If the URL already contains a transformation segment (detected by the
 * presence of known transformation prefixes like `f_`, `w_`, `q_`, `c_`
 * immediately after `/upload/`), the URL is returned unchanged to avoid
 * duplication.
 */
function injectCloudinaryTransforms(
  src: string,
  width: number,
  quality?: number
): string {
  const match = src.match(CLOUDINARY_REGEX)
  if (!match) return src

  // Everything after `/upload/`
  const uploadIndex = src.indexOf("/upload/") + "/upload/".length
  const afterUpload = src.slice(uploadIndex)

  // Guard: if transformations already exist (first path segment contains
  // known Cloudinary transform prefixes), return as-is.
  const firstSegment = afterUpload.split("/")[0]
  if (/^[a-z]_/.test(firstSegment)) {
    return src
  }

  // Build transformation string
  const q = quality && quality > 0 && quality < 100 ? quality : undefined
  const transforms = [
    "f_auto",
    q ? `q_${q}` : "q_auto",
    `w_${width}`,
  ].join(",")

  // Insert transforms between `/upload/` and the rest (version/public-id)
  return src.slice(0, uploadIndex) + transforms + "/" + afterUpload
}

// ── Next.js custom image loader ──

/**
 * Custom Next.js image loader for `<Image loader={cloudinaryLoader}>`.
 *
 * For Cloudinary URLs: returns a transformed Cloudinary delivery URL with
 * `f_auto`, `q_auto`, and `w_<width>`. The browser fetches directly from
 * Cloudinary's CDN — **no** `/_next/image` proxy hop.
 *
 * For non-Cloudinary URLs: returns `src` unchanged. When a custom `loader`
 * is set, Next.js renders the returned URL directly in the `<img srcset>`
 * without proxying through `/_next/image`.
 */
export function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  if (isCloudinaryUrl(src)) {
    return injectCloudinaryTransforms(src, width, quality)
  }
  // Non-Cloudinary: return as-is (picsum, unsplash, etc.)
  return src
}

// ── Plain <img> / <motion.img> helper ──

/**
 * Returns an optimized Cloudinary delivery URL for use with plain `<img>`,
 * `<motion.img>`, or any non-Next.js-Image context.
 *
 * For non-Cloudinary URLs, returns the original `src` unchanged.
 */
export function getOptimizedCloudinaryUrl(
  src: string,
  width: number,
  quality?: number
): string {
  if (isCloudinaryUrl(src)) {
    return injectCloudinaryTransforms(src, width, quality)
  }
  return src
}
