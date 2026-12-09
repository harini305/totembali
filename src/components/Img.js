import dims from "@/data/images.json";

/** Responsive WebP from public/images (made by scripts/images.mjs). Lazy unless `priority`. */
export default function Img({ src, alt, sizes = "100vw", priority = false, className, style }) {
  const d = dims[src];
  if (!d) throw new Error(`Unknown image: ${src}`);
  const srcSet = d.small ? `/images/${src}-800.webp 800w, /images/${src}.webp ${d.w}w` : undefined;
  return (
    <img
      src={`/images/${src}.webp`}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      width={d.w}
      height={d.h}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={style}
    />
  );
}
