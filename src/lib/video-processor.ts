"use client";

import { useEffect, useRef } from "react";
import { LocalVideoTrack, Track } from "livekit-client";
import { useLocalParticipant } from "@livekit/components-react";
import { getCachedUserSettings, UserSettings } from "./user-settings";

// Cache dynamically imported module so subsequent saves don't re-resolve it
let trackProcessorsPromise: Promise<typeof import("@livekit/track-processors")> | null = null;
function loadTrackProcessors() {
  if (!trackProcessorsPromise) {
    trackProcessorsPromise = import("@livekit/track-processors");
  }
  return trackProcessorsPromise;
}

/**
 * Hook to apply real-time background blur and virtual background
 * to the user's live camera track using LiveKit's official WebGL / MediaPipe shaders.
 */
export function useLiveBackgroundProcessor() {
  const { localParticipant, isCameraEnabled } = useLocalParticipant();
  const processorRef = useRef<any>(null);
  const boundTrackRef = useRef<LocalVideoTrack | null>(null);
  const isInitializingRef = useRef(false);
  const currentModeRef = useRef<string>("disabled");
  const pendingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    let isMounted = true;

    async function applyBackgroundSettings(settings: UserSettings) {
      if (!isMounted) return;

      const cameraPub = localParticipant.getTrackPublication(Track.Source.Camera);
      const videoTrack = cameraPub?.videoTrack as LocalVideoTrack | undefined;

      // If the underlying video track changed (e.g. camera toggled off/on), reset stale processor ref
      if (videoTrack !== boundTrackRef.current) {
        processorRef.current = null;
        currentModeRef.current = "disabled";
        boundTrackRef.current = videoTrack ?? null;
      }

      // Determine desired effect
      const shouldBlur = !!settings.backgroundBlur && settings.selectedBackgroundIndex === -1;
      const selectedImg =
        settings.selectedBackgroundIndex >= 0 &&
        settings.backgroundImages &&
        settings.backgroundImages[settings.selectedBackgroundIndex]
          ? settings.backgroundImages[settings.selectedBackgroundIndex]
          : null;
      const shouldVirtualBg = !shouldBlur && !!selectedImg;

      const blurRadius = Math.max(1, Math.min(settings.blurLevel || 10, 30));
      const desiredModeKey = shouldBlur
        ? `blur-${blurRadius}`
        : shouldVirtualBg
        ? `virtual-${settings.selectedBackgroundIndex}-${selectedImg?.length ?? 0}`
        : "disabled";

      // Skip redundant work if the exact same mode is already active on this track
      if (currentModeRef.current === desiredModeKey) {
        return;
      }

      // If neither is requested, turn off processor
      if (!shouldBlur && !shouldVirtualBg) {
        if (processorRef.current && videoTrack) {
          try {
            await processorRef.current.switchTo({ mode: "disabled" });
          } catch {
            try {
              await videoTrack.stopProcessor();
            } catch {}
          }
          currentModeRef.current = "disabled";
        }
        return;
      }

      // If camera is currently off or video track not available yet, wait
      if (!videoTrack) return;

      try {
        if (isInitializingRef.current) return;
        isInitializingRef.current = true;

        const { BackgroundProcessor, supportsBackgroundProcessors } = await loadTrackProcessors();

        if (!supportsBackgroundProcessors()) {
          console.warn("Background processors not supported in this browser.");
          return;
        }

        // Cap FPS slightly in Data Saver mode to keep devices cool and responsive
        const maxFps = settings.dataSaverMode ? 18 : 24;

        if (!processorRef.current) {
          if (shouldBlur) {
            const processor = BackgroundProcessor({
              mode: "background-blur",
              blurRadius,
              maxFps,
            });
            await videoTrack.setProcessor(processor);
            processorRef.current = processor;
            boundTrackRef.current = videoTrack;
            currentModeRef.current = desiredModeKey;
          } else if (shouldVirtualBg && selectedImg) {
            const processor = BackgroundProcessor({
              mode: "virtual-background",
              imagePath: selectedImg,
              maxFps,
            });
            await videoTrack.setProcessor(processor);
            processorRef.current = processor;
            boundTrackRef.current = videoTrack;
            currentModeRef.current = desiredModeKey;
          }
        } else {
          // Switch existing processor on-the-fly without rebuilding WebRTC pipeline
          if (shouldBlur) {
            await processorRef.current.switchTo({
              mode: "background-blur",
              blurRadius,
            });
            currentModeRef.current = desiredModeKey;
          } else if (shouldVirtualBg && selectedImg) {
            await processorRef.current.switchTo({
              mode: "virtual-background",
              imagePath: selectedImg,
            });
            currentModeRef.current = desiredModeKey;
          }
        }
      } catch (err: unknown) {
        console.warn("Failed to apply video background processor:", err);
      } finally {
        isInitializingRef.current = false;
      }
    }

    // Apply initially
    const initialSettings = getCachedUserSettings();
    applyBackgroundSettings(initialSettings);

    // Defer slightly on save so drawer close animation & preview cleanup finish without UI lag
    const handleProfileUpdate = (e: CustomEvent<UserSettings>) => {
      if (!e.detail) return;
      if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);
      const nextSettings = e.detail;
      pendingTimerRef.current = setTimeout(() => {
        applyBackgroundSettings(nextSettings);
      }, 120);
    };

    window.addEventListener("nilaa_profile_updated" as any, handleProfileUpdate);

    return () => {
      isMounted = false;
      if (pendingTimerRef.current) clearTimeout(pendingTimerRef.current);
      window.removeEventListener("nilaa_profile_updated" as any, handleProfileUpdate);
    };
  }, [localParticipant, isCameraEnabled]);
}
