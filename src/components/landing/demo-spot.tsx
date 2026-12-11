"use client";

import { Mic, Wifi } from "lucide-react";
import { AssetSlot } from "./asset-placeholder";

interface DemoSpotProps {
  chipAudio: string;
  chipNetwork: string;
  placeholderLabel: string;
  placeholderAlt: string;
  imageSrc?: string;
  videoSrc?: string;
}

/**
 * Section 4.2: Demo Spot
 * Large browser frame sitting on a sky-blue-to-warm-cream/orange gradient with soft glow,
 * swappable image/video slot, and two floating status chips.
 */
export function DemoSpot({
  chipAudio,
  chipNetwork,
  placeholderLabel,
  placeholderAlt,
  imageSrc,
  videoSrc,
}: DemoSpotProps) {
  return (
    <div className="relative mx-auto w-full max-w-[1040px]">
      {/* Gradient backdrop fading from sky blue into warm orange/cream with soft glow */}
      <div
        className="relative rounded-[28px] sm:rounded-[32px] p-4 sm:p-8 md:p-10 shadow-[0_24px_80px_-16px_rgba(47,127,203,0.25)] border border-white/70"
        style={{
          background:
            "linear-gradient(150deg, rgba(107,166,224,0.42) 0%, rgba(168,210,247,0.52) 45%, rgba(251,207,159,0.58) 78%, rgba(253,243,227,0.9) 100%)",
        }}
      >
        {/* Subtle ambient radial glow behind frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-[28px] bg-white/30 blur-2xl"
        />

        {/* Floating Browser Frame (slow float stops under prefers-reduced-motion) */}
        <div className="relative z-10 nilaa-float rounded-[20px] sm:rounded-[24px] bg-white/95 border border-white/90 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.18)] overflow-hidden">
          {/* Minimal browser window bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50/90 border-b border-slate-200/70">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            </div>
            <div className="px-3 py-0.5 rounded-full bg-white border border-slate-200/80 text-[11px] font-mono text-slate-500">
              nilaa.rtc
            </div>
            <div className="w-10" aria-hidden="true" />
          </div>

          {/* Swappable image / video / placeholder slot */}
          <div className="p-2 sm:p-3 bg-slate-950/5">
            <AssetSlot
              label={placeholderLabel}
              alt={placeholderAlt}
              aspectClass="aspect-[16/10]"
              imageSrc={imageSrc}
              videoSrc={videoSrc}
              className="rounded-[14px] sm:rounded-[16px]"
            />
          </div>
        </div>

        {/* Two floating chips: beside the frame on md+, cleanly centered row on mobile */}
        <div className="relative z-20 mt-4 flex flex-wrap items-center justify-center gap-2.5 md:mt-0">
          {/* Chip 1: Clear audio */}
          <div className="md:absolute md:-left-4 md:bottom-12 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-white shadow-[0_10px_30px_-8px_rgba(15,23,42,0.15)] text-xs sm:text-sm font-medium text-[#0F172A]">
            <span className="h-6 w-6 rounded-full bg-sky-50 text-[#2F7FCB] flex items-center justify-center shrink-0">
              <Mic className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span>{chipAudio}</span>
          </div>

          {/* Chip 2: Network: Excellent */}
          <div className="md:absolute md:-right-4 md:top-12 inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-md border border-white shadow-[0_10px_30px_-8px_rgba(15,23,42,0.15)] text-xs sm:text-sm font-medium text-[#0F172A]">
            <span className="h-6 w-6 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span>{chipNetwork}</span>
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
