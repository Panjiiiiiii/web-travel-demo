import Image from "next/image";

type Tone = "sunset" | "forest" | "sea" | "dusk";

type Props = {
  /** Descriptive Indonesian alt text. */
  alt: string;
  /** Caption shown on the placeholder, e.g. "Foto: mobil travel di jalan raya". Hidden once `src` is set. */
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
 * Image slot: renders a lightweight gradient placeholder (static SVG in
 * /public/placeholders) with a visible caption today, and a real optimized
 * photo tomorrow. To swap, pass `src` and nothing else needs to change.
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
  return (
    <div className={`relative overflow-hidden rounded-[var(--radius-card)] bg-cream-deep ${className}`} style={{ aspectRatio: ratio }}>
      <Image
        src={src ?? `/placeholders/${tone}.svg`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        // SVG placeholders are served as-is; real photos go through the image optimizer.
        unoptimized={!src}
        className="object-cover"
      />
      {!src ? (
        <span aria-hidden="true" className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-lg bg-black/55 px-3 py-1.5 text-xs font-medium text-white md:text-sm">
          {label}
        </span>
      ) : null}
    </div>
  );
}
