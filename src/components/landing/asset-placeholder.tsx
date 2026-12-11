"use client";

import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface AssetSlotProps {
  label: string;
  alt: string;
  aspectClass?: string;
  imageSrc?: string;
  videoSrc?: string;
  className?: string;
  priority?: boolean;
}

/**
 * Swappable media slot for landing page visuals.
 * Renders a real <video>, <Image>, or a neutral gray placeholder box
 * with the exact intended aspect ratio so assets can be swapped without layout changes.
 */
export function AssetSlot({
  label,
  alt,
  aspectClass = "aspect-[16/10]",
  imageSrc,
  videoSrc,
  className = "",
  priority = false,
}: AssetSlotProps) {
  if (videoSrc) {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl bg-slate-900 ${aspectClass} ${className}`}>
        <video
          src={videoSrc}
          aria-label={alt}
          autoPlay
          loop
          muted
          playsInline
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  if (imageSrc) {
    return (
      <div className={`relative w-full overflow-hidden rounded-2xl bg-slate-100 ${aspectClass} ${className}`}>
        <Image
          src={imageSrc}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 1000px"
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative w-full overflow-hidden rounded-2xl bg-slate-100 border border-slate-200/80 flex flex-col items-center justify-center p-6 text-center text-slate-500 ${aspectClass} ${className}`}
    >
      <div className="h-11 w-11 rounded-2xl bg-slate-200/80 flex items-center justify-center mb-2.5 text-slate-500">
        <ImageIcon className="h-5 w-5" aria-hidden="true" />
      </div>
      <span className="text-xs sm:text-sm font-medium text-slate-600 max-w-xs">
        {label}
      </span>
      <span className="mt-1 text-[11px] text-slate-400">Placeholder asset</span>
    </div>
  );
}
