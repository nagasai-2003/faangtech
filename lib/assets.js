// Central list of every image the site uses. Images live on Cloudinary, not in /public.
//
// Adding an image:
//   1. Upload it to Cloudinary (cloud "y9l5vj96").
//   2. Copy its "version" and file name (public ID) from the URL Cloudinary gives you,
//      e.g. https://res.cloudinary.com/y9l5vj96/image/upload/v1796113196/next-you.jpg
//                                                          ^^^^^^^^^^^ ^^^^^^^^^^^
//   3. Add a line to ASSETS below: myImage: cld("next-you.jpg", 1796113196)
//   4. Use it in a component: import { ASSETS } from "@/lib/assets"; <img src={ASSETS.myImage} />

export const CLOUDINARY_CLOUD = "y9l5vj96";
export const CLOUDINARY_BASE = `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/`;

/**
 * Build a Cloudinary image URL.
 * @param {string} publicId  File name / path in Cloudinary, e.g. "next-you.jpg" or "students/kavya.jpg".
 * @param {number | string} [version]  The "v1234567890" number from the URL (keeps caches correct after re-uploads).
 * @param {string} [transform]  Optional Cloudinary transformation, e.g. "f_auto,q_auto,w_800".
 * @returns {string}
 */
export function cld(publicId, version, transform) {
  const parts = ["image/upload"];
  if (transform) parts.push(transform);
  if (version) parts.push(`v${String(version).replace(/^v/, "")}`);
  parts.push(publicId.replace(/^\/+/, ""));
  return CLOUDINARY_BASE + parts.join("/");
}

/** Every image the site uses, by name. */
export const ASSETS = {
  /** Square photo on the "Next could be you" card at the end of the placement wall. */
  nextYou: cld("next-you.jpg", 1796113196),
};

/**
 * Turn an image value into a usable URL: full URLs pass through, an ASSETS name
 * (e.g. "nextYou") becomes its Cloudinary URL, and anything else (a local
 * "/media/..." path not yet moved to Cloudinary) is returned unchanged.
 * @param {string | undefined | null} value
 * @param {string} [fallback]
 * @returns {string}
 */
export function assetUrl(value, fallback = "") {
  if (!value) return fallback;
  if (/^https?:\/\//.test(value)) return value;
  if (Object.prototype.hasOwnProperty.call(ASSETS, value)) return ASSETS[/** @type {keyof typeof ASSETS} */ (value)];
  return value;
}
