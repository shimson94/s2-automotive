import { Camera } from "lucide-react";

/**
 * Premium gradient placeholder shown until real photography is added.
 * Replace by dropping images into /public/images and swapping this
 * component for next/image where used.
 */
export default function ImagePlaceholder({
  label,
  ratio = "aspect-[4/3]",
  className = ""
}: {
  label: string;
  ratio?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-ink-800 via-ink-900 to-ink-950 ${ratio} ${className}`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(249,115,22,.14),transparent_55%)]" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="flex flex-col items-center gap-2 text-ink-500">
          <Camera size={28} aria-hidden />
          <span className="px-4 text-center text-xs font-medium">{label}</span>
        </div>
      </div>
    </div>
  );
}
