import Image from "next/image";

type Tone = "sunset" | "forest" | "sea" | "dusk";

const TONES: Record<Tone, [string, string, string]> = {
  sunset: ["#ff8a50", "#ff5722", "#7a2a0c"],
  forest: ["#7fb48f", "#2f6b4a", "#16352a"],
  sea: ["#7cc3d6", "#2d7d9a", "#173f52"],
  dusk: ["#9aa3ad", "#4b5662", "#303841"],
};

function escapeXml(s: string) {
  return s.replace(/[<>&'"]/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", "'": "&apos;", '"': "&quot;" })[c]!);
}

/** Lightweight SVG placeholder (data URI, no network request). */
function placeholderSvg(label: string, tone: Tone, w: number, h: number) {
  const [a, b, c] = TONES[tone];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><path d="M0 ${h * 0.78} Q ${w * 0.3} ${h * 0.6} ${w * 0.55} ${h * 0.74} T ${w} ${h * 0.7} V ${h} H 0 Z" fill="#000" fill-opacity=".18"/><rect x="${w * 0.04}" y="${h - 64}" rx="12" width="${Math.min(w * 0.92, label.length * 11 + 32)}" height="44" fill="#000" fill-opacity=".45"/><text x="${w * 0.04 + 16}" y="${h - 36}" font-family="Poppins,Arial,sans-serif" font-size="18" fill="#fff">${escapeXml(label)}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

type Props = {
  /** Descriptive Indonesian alt text. */
  alt: string;
  /** Text printed on the placeholder, e.g. "Foto: mobil travel di jalan raya". */
  label: string;
  /** Set to a real photo path (e.g. "/foto/hiace.jpg") to replace the placeholder. */
  src?: string;
  tone?: Tone;
  /** CSS aspect ratio of the box, e.g. "16/9". */
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Image slot that renders a gradient placeholder today and a real photo
 * tomorrow: pass `src` and nothing else needs to change.
 */
export function PlaceholderImage({
  alt,
  label,
  src,
  tone = "sunset",
  ratio = "16/9",
  sizes = "100vw",
  priority = false,
  className = "",
}: Props) {
  const [rw, rh] = ratio.split("/").map(Number);
  const w = 800;
  const h = Math.round((w * rh) / rw);
  return (
    <div className={`relative overflow-hidden rounded-[var(--radius-card)] bg-cream-deep ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        src={src ?? placeholderSvg(label, tone, w, h)}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
