import type { CSSProperties } from "react";
import { placements } from "@/data/placements";

/** Small face-cropped thumbnail from Cloudinary (other URLs are used as they are). */
const thumb = (url: string) => (url.includes("/image/upload/") ? url.replace("/image/upload/", "/image/upload/c_fill,g_face,w_220,h_254,f_auto,q_auto/") : url);

/**
 * Honeycomb of placed students' photos (pointy-top hexagons), centred on its middle cell.
 * `next` turns the middle cell into a "You'll be next ?" cell. Styles: .comb / .hex in globals.css.
 */
export function Honeycomb({
  rows = 7,
  cols = 9,
  next = false,
  eager = false,
  className = "",
}: {
  rows?: number;
  cols?: number;
  next?: boolean;
  eager?: boolean;
  className?: string;
}) {
  const photos = placements.map((p) => p.photo).filter(Boolean);
  if (!photos.length) return null;
  const midRow = Math.floor(rows / 2);
  const midCol = Math.floor(cols / 2);
  const style = {
    "--mx": `${midCol + 0.5 + (midRow % 2 ? 0.5 : 0)}`,
    "--my": `${midRow}`,
  } as CSSProperties;
  let n = 0;
  return (
    <div className={`comb ${className}`} style={style} aria-hidden>
      {Array.from({ length: rows }, (_, r) => (
        <div key={r} className={`comb-row ${r % 2 ? "comb-row-odd" : ""}`}>
          {Array.from({ length: cols }, (_, c) => {
            if (next && r === midRow && c === midCol) {
              return (
                <div key={c} className="hex hex-next">
                  <span className="hex-q">?</span>
                  <span className="hex-label">You&apos;ll be next</span>
                </div>
              );
            }
            const src = photos[n++ % photos.length];
            return (
              <div key={c} className="hex">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(src)} alt="" loading={eager ? "eager" : "lazy"} decoding="async" />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}
