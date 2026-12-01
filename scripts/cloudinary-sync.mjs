// `npm run assets:sync` — read-only sync of the Cloudinary media library into the site.
//
// 1. Walks the asset folder FAANG_tech/media and every nested folder (Admin API: sub_folders),
//    listing each folder's assets page by page (Admin API: resources_by_asset_folder).
// 2. Keeps only assets whose real `asset_folder` metadata is inside FAANG_tech/media.
// 3. Writes cloudinary-assets.json (images and videos listed separately).
// 4. Rewrites ONLY the generated block in lib/assets.js (between the GENERATED markers);
//    cld(), assetUrl() and the rest of that file are left alone.
//
// Nothing is downloaded, and nothing in Cloudinary is created, changed or deleted.
// Credentials come from .env (CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET).

import "dotenv/config";
import { v2 as cloudinary } from "cloudinary";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const ROOT_FOLDER = "FAANG_tech/media";
// Folder (relative to ROOT_FOLDER) → key in the generated ASSETS object.
const IMAGE_CATEGORIES = ["img", "logos", "students", "team", "videos"];

const JSON_OUT = fileURLToPath(new URL("../cloudinary-assets.json", import.meta.url));
const ASSETS_JS = fileURLToPath(new URL("../lib/assets.js", import.meta.url));
const START = "// <GENERATED:cloudinary-sync>";
const END = "// </GENERATED:cloudinary-sync>";

const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
  console.error("Missing CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET in .env");
  process.exit(1);
}
cloudinary.config({
  cloud_name: CLOUDINARY_CLOUD_NAME,
  api_key: CLOUDINARY_API_KEY,
  api_secret: CLOUDINARY_API_SECRET,
  secure: true,
});

// ---------- Fetch (read-only Admin API calls) ----------

async function allPages(fetchPage, listKey) {
  const out = [];
  let next_cursor;
  do {
    const res = await fetchPage(next_cursor);
    out.push(...(res[listKey] || []));
    next_cursor = res.next_cursor;
  } while (next_cursor);
  return out;
}

async function walkFolders(path) {
  const subs = await allPages((next_cursor) => cloudinary.api.sub_folders(path, { max_results: 500, next_cursor }), "folders");
  const nested = await Promise.all(subs.map((f) => walkFolders(f.path)));
  return [path, ...nested.flat()];
}

async function assetsIn(folder) {
  return allPages(
    (next_cursor) => cloudinary.api.resources_by_asset_folder(folder, { max_results: 500, next_cursor }),
    "resources",
  );
}

const inRoot = (f) => f === ROOT_FOLDER || (typeof f === "string" && f.startsWith(ROOT_FOLDER + "/"));

const folders = await walkFolders(ROOT_FOLDER);
const seen = new Map();
for (const folder of folders) {
  for (const r of await assetsIn(folder)) {
    if (!inRoot(r.asset_folder)) continue; // trust the asset's own metadata, not the folder we asked for
    seen.set(`${r.resource_type}:${r.public_id}`, r);
  }
}

const pick = (r) => ({
  public_id: r.public_id,
  asset_folder: r.asset_folder,
  display_name: r.display_name ?? null,
  secure_url: r.secure_url,
  version: r.version,
  format: r.format ?? null,
  width: r.width ?? null,
  height: r.height ?? null,
  resource_type: r.resource_type,
});

const byPath = (a, b) => a.asset_folder.localeCompare(b.asset_folder) || a.public_id.localeCompare(b.public_id);
const all = [...seen.values()].map(pick).sort(byPath);
const images = all.filter((a) => a.resource_type === "image");
const videos = all.filter((a) => a.resource_type === "video");
const other = all.filter((a) => a.resource_type !== "image" && a.resource_type !== "video");

const countBy = (list) =>
  list.reduce((m, a) => ((m[a.asset_folder] = (m[a.asset_folder] || 0) + 1), m), /** @type {Record<string, number>} */ ({}));

await writeFile(
  JSON_OUT,
  JSON.stringify(
    {
      cloud_name: CLOUDINARY_CLOUD_NAME,
      root_folder: ROOT_FOLDER,
      folders_scanned: folders,
      totals: { all: all.length, images: images.length, videos: videos.length, other: other.length },
      image_count_by_folder: countBy(images),
      video_count_by_folder: countBy(videos),
      images,
      videos,
      ...(other.length ? { other } : {}),
    },
    null,
    2,
  ) + "\n",
);

// ---------- Generate lib/assets.js block ----------

const camel = (s) => {
  const words = String(s)
    .replace(/\.[a-z0-9]+$/i, "")
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, " ")
    .split(/[\s_-]+/)
    .filter(Boolean);
  let k = words.map((w, i) => (i ? w[0].toUpperCase() + w.slice(1).toLowerCase() : w.toLowerCase())).join("");
  if (!k) k = "asset";
  if (/^\d/.test(k)) k = "_" + k;
  return k;
};

/** @type {Record<string, Record<string, string>>} */
const groups = Object.fromEntries(IMAGE_CATEGORIES.map((c) => [c, {}]));
const unmatched = [];
for (const a of images) {
  const rel = a.asset_folder.slice(ROOT_FOLDER.length + 1); // "" for the root itself
  const top = rel.split("/")[0];
  const cat = IMAGE_CATEGORIES.includes(top) ? top : "other";
  groups[cat] ??= {};
  if (cat === "other") unmatched.push(a.asset_folder);
  // Nested deeper than the category folder (e.g. img/path/step-1) → prefix with the sub-path.
  const sub = rel.split("/").slice(1).join(" ");
  const base = camel(`${sub} ${a.display_name || a.public_id.split("/").pop()}`);
  let key = base;
  for (let n = 2; key in groups[cat]; n++) key = `${base}${n}`;
  groups[cat][key] = a.secure_url;
}

const q = (s) => JSON.stringify(s);
const block = [
  START,
  `// Written by scripts/cloudinary-sync.mjs from ${ROOT_FOLDER} — do not edit by hand; run \`npm run assets:sync\`.`,
  `// ${images.length} images. Videos are listed in cloudinary-assets.json only.`,
  "export const CLOUDINARY_IMAGES = {",
  ...Object.entries(groups)
    .filter(([cat, g]) => IMAGE_CATEGORIES.includes(cat) || Object.keys(g).length)
    .flatMap(([cat, g]) => [
      `  ${cat}: {`,
      ...Object.entries(g).map(([k, url]) => `    ${k}: ${q(url)},`),
      "  },",
    ]),
  "};",
  END,
].join("\n");

const src = await readFile(ASSETS_JS, "utf8");
const s = src.indexOf(START);
const e = src.indexOf(END);
if (s === -1 || e === -1) {
  console.error(`lib/assets.js has no ${START} … ${END} block; not touching it.`);
  process.exit(1);
}
await writeFile(ASSETS_JS, src.slice(0, s) + block + src.slice(e + END.length));

// ---------- Report ----------

console.log(`Scanned ${folders.length} folders under ${ROOT_FOLDER}`);
console.log(`Total assets: ${all.length}  (images ${images.length}, videos ${videos.length}${other.length ? `, other ${other.length}` : ""})`);
console.log("Images per folder:");
for (const [f, n] of Object.entries(countBy(images))) console.log(`  ${f.padEnd(32)} ${n}`);
if (videos.length) {
  console.log("Videos per folder:");
  for (const [f, n] of Object.entries(countBy(videos))) console.log(`  ${f.padEnd(32)} ${n}`);
}
if (unmatched.length) console.log(`Note: ${unmatched.length} images outside img/logos/students/team/videos went to ASSETS.other`);
console.log("Wrote cloudinary-assets.json and the generated block in lib/assets.js");
