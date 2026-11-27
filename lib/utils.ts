export const GRADIENTS = [
  "linear-gradient(160deg,#1f5fd6,#0b1533)",
  "linear-gradient(160deg,#1f9d55,#0b3b23)",
  "linear-gradient(160deg,#f28c18,#7a3d00)",
  "linear-gradient(160deg,#e2262b,#5e0b0d)",
  "linear-gradient(160deg,#3b4a6b,#0b1533)",
  "linear-gradient(160deg,#7a5af8,#2a1a6b)",
];

export const BRAND_COLORS = ["#1f5fd6", "#111111", "#f28c18", "#e2262b", "#1f9d55"];

/** Stable colour per name, so a student keeps the same colour everywhere. */
export function gradientFor(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return GRADIENTS[h % GRADIENTS.length];
}

export function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export const lpa = (n: number) => `₹${Number.isInteger(n) ? n : n.toFixed(1)} LPA`;

export const pad2 = (n: number) => String(n).padStart(2, "0");
