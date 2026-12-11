"use client";

import { useEffect, useState } from "react";
import { Wifi, Sparkles, Gauge, Volume2, Check } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { AssetSlot } from "./asset-placeholder";
import type { LandingCopy } from "@/lib/i18n/landing";

interface HowNilaaHelpsProps {
  copy: LandingCopy["howItHelps"];
  reportImageSrc?: string;
}

const WAVE_BAR_HEIGHTS = [
  24, 42, 65, 38, 82, 54, 92, 68, 45, 88, 60, 35, 76, 95, 52, 40, 72, 58, 32, 48, 66, 36, 26,
];

/**
 * Section 4.3: How Nilaa helps
 * Row 1: Card 1 (Clear, high-quality workspace + interactive Network Health panel) & Card 2 (Nilaa listens + timer/waveform/captions)
 * Row 2: Card 3 full-width (Your report is ready + swappable report screenshot slot)
 */
export function HowNilaaHelps({ copy, reportImageSrc }: HowNilaaHelpsProps) {
  const [selectedMode, setSelectedMode] = useState<"auto" | "saver" | "audio-only">("auto");
  const [seconds, setSeconds] = useState(8);
  const prefersReducedMotion = useReducedMotion();

  // Gentle counting timer starting at 00:08 (paused when user prefers reduced motion)
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setSeconds((prev) => (prev >= 59 ? 8 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const formattedTime = `00:${String(seconds).padStart(2, "0")}`;

  const optionIcons = {
    auto: Sparkles,
    saver: Gauge,
    "audio-only": Volume2,
  };

  return (
    <div className="space-y-8">
      <h2 className="font-sans text-3xl sm:text-4xl md:text-[42px] font-medium tracking-tight text-[#0F172A] text-center">
        {copy.title}
      </h2>

      {/* Row 1: Two cards side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Clear, high-quality workspace (Neutral card + dark Network Health panel) */}
        <article className="rounded-[28px] sm:rounded-[32px] bg-white/90 backdrop-blur-md border border-white shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-2.5">
            <h3 className="font-sans text-xl sm:text-2xl font-medium tracking-tight text-[#0F172A]">
              {copy.card1.title}
            </h3>
            <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
              {copy.card1.copy}
            </p>
          </div>

          {/* Interactive Network Health HTML/CSS Panel */}
          <div className="rounded-2xl bg-[#0F172A] border border-white/10 p-4 sm:p-5 text-white shadow-xl">
            {/* Panel Header */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Wifi className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span className="text-xs sm:text-sm font-semibold text-white">
                  {copy.card1.panelHeader}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {/* 3-bar green signal indicator */}
                <span className="inline-flex items-end gap-[2px]" aria-hidden="true">
                  <span className="w-[3px] h-2 rounded-full bg-emerald-400" />
                  <span className="w-[3px] h-3 rounded-full bg-emerald-400" />
                  <span className="w-[3px] h-4 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs font-medium text-emerald-400">
                  {copy.card1.statusExcellent}
                </span>
              </div>
            </div>

            {/* Clickable Mode Options */}
            <div className="space-y-2" role="group" aria-label={copy.card1.panelHeader}>
              {copy.card1.options.map((opt) => {
                const Icon = optionIcons[opt.id];
                const isSelected = selectedMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedMode(opt.id)}
                    className={`w-full flex items-center justify-between gap-3 p-3 rounded-xl text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                      isSelected
                        ? "bg-sky-500/20 border border-sky-400/60"
                        : "bg-white/[0.03] hover:bg-white/[0.08] border border-transparent"
                    }`}
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Icon
                        className={`h-4 w-4 mt-0.5 shrink-0 ${
                          isSelected ? "text-sky-400" : "text-slate-400"
                        }`}
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-medium text-white">
                          {opt.title}
                        </div>
                        <div className="text-[11px] sm:text-xs text-slate-300 leading-snug">
                          {opt.subtitle}
                        </div>
                      </div>
                    </div>
                    {isSelected && (
                      <Check className="h-4 w-4 text-sky-400 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </article>

        {/* Card 2: Nilaa listens (Indigo/blue gradient card with timer, waveform, bilingual captions) */}
        <article
          className="rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 text-white shadow-[0_20px_60px_-15px_rgba(47,127,203,0.32)] flex flex-col justify-between gap-6 border border-white/25"
          style={{
            background:
              "linear-gradient(155deg, #5685F5 0%, #3E6AE4 55%, #2F56C9 100%)",
          }}
        >
          <div className="space-y-2.5">
            <h3 className="font-sans text-xl sm:text-2xl font-medium tracking-tight text-white">
              {copy.card2.title}
            </h3>
            <p className="text-sm sm:text-base text-white/90 leading-relaxed">
              {copy.card2.copy}
            </p>
          </div>

          {/* Timer + Waveform + Live Bilingual Captions */}
          <div className="space-y-5">
            {/* Recording timer */}
            <div className="text-center space-y-1">
              <div className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                {formattedTime}
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85">
                <span className="h-2 w-2 rounded-full bg-rose-400" aria-hidden="true" />
                <span>{copy.card2.recordingLabel}</span>
              </div>
            </div>

            {/* CSS/SVG Looping Waveform */}
            <div
              className="h-14 flex items-center justify-center gap-1 sm:gap-1.5 px-2"
              aria-hidden="true"
            >
              {WAVE_BAR_HEIGHTS.map((pct, idx) => (
                <span
                  key={idx}
                  className="nilaa-wave-bar w-1 sm:w-1.5 rounded-full bg-white/85"
                  style={{
                    height: `${pct}%`,
                    animationDelay: `${(idx % 7) * 0.14}s`,
                  }}
                />
              ))}
            </div>

            {/* Two live caption lines: English + Khmer side by side */}
            <div className="rounded-2xl bg-slate-950/35 backdrop-blur-md border border-white/15 p-4 space-y-2.5">
              <p className="font-sans text-sm sm:text-base font-medium text-white leading-snug">
                {copy.card2.captionEn}
              </p>
              <p
                lang="km"
                className="font-khmer text-sm sm:text-base font-normal text-sky-100 leading-[1.75]"
              >
                {copy.card2.captionKm}
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* Row 2: Card 3 (full-width: text left, report UI right) */}
      <article className="rounded-[28px] sm:rounded-[32px] bg-white/90 backdrop-blur-md border border-white shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-sans text-xl sm:text-2xl font-medium tracking-tight text-[#0F172A]">
            {copy.card3.title}
          </h3>
          <p className="text-sm sm:text-base text-[#64748B] leading-relaxed">
            {copy.card3.copy}
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-[20px] sm:rounded-[24px] bg-gradient-to-br from-sky-50 to-amber-50/70 p-3 sm:p-4 border border-slate-200/70 shadow-inner">
            <AssetSlot
              label={copy.card3.placeholderLabel}
              alt={copy.card3.placeholderAlt}
              aspectClass="aspect-[16/10]"
              imageSrc={reportImageSrc}
              className="rounded-xl sm:rounded-2xl shadow-sm"
            />
          </div>
        </div>
      </article>
    </div>
  );
}
