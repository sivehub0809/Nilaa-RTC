"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Video,
  Zap,
  Shield,
  Smile,
  ArrowRight,
  Keyboard,
  Users,
  User,
  Menu,
  X,
  Mail,
  Languages,
  FileText,
  Wifi,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { generateMeetingCode, normalizeMeetingCode } from "@/lib/utils";
import { fetchUserSettings, getCachedUserSettings, type UserSettings } from "@/lib/user-settings";
import { getOrRestoreSession, persistSessionBackup, clearSessionBackup } from "@/lib/supabase/auth-helper";
import { type User as SupabaseUser } from "@supabase/supabase-js";
import { InstallPwaButton } from "@/components/ui/install-pwa-button";
import { InvalidCodeModal } from "@/components/meeting/invalid-code-modal";
import { getLandingCopy, type LandingLocale } from "@/lib/i18n/landing";
import { FadeUpSection } from "@/components/landing/motion-primitives";
import { DemoSpot } from "@/components/landing/demo-spot";
import { HowNilaaHelps } from "@/components/landing/how-nilaa-helps";
import { toast } from "sonner";

export function LandingClient() {
  const router = useRouter();
  const [meetingCode, setMeetingCode] = useState("");
  const [isStarting, setIsStarting] = useState(false);
  const [isCheckingCode, setIsCheckingCode] = useState(false);
  const [isInvalidModalOpen, setIsInvalidModalOpen] = useState(false);
  const [user, setUser] = useState<SupabaseUser | null>(() => {
    if (typeof window !== "undefined") {
      try {
        const backupRaw = localStorage.getItem("nilaa_session_backup");
        if (backupRaw) {
          const parsed = JSON.parse(backupRaw);
          return parsed.user || null;
        }
      } catch {}
    }
    return null;
  });
  const [profile, setProfile] = useState<UserSettings | null>(() => getCachedUserSettings());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [locale, setLocale] = useState<LandingLocale>("en");
  const copy = getLandingCopy(locale);

  useEffect(() => {
    const supabase = createClient();

    // 1. Initial session restoration (restores from cookies or persistent local backup)
    getOrRestoreSession().then(async ({ user }) => {
      if (user) {
        setUser(user);
        const fresh = await fetchUserSettings();
        setProfile(fresh);
        // If user is already authenticated and not explicitly viewing landing (?landing=1), send to /home
        if (typeof window !== "undefined" && !window.location.search.includes("landing=1")) {
          router.replace("/home");
        }
      }
    });

    // 2. Continuous auth subscription
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        persistSessionBackup(session);
        setUser(session.user);
        const fresh = await fetchUserSettings();
        setProfile(fresh);
      } else if (event === "SIGNED_OUT") {
        clearSessionBackup();
        setUser(null);
        setProfile(null);
      }
    });

    const handleProfileUpdated = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail) {
        setProfile((prev: any) => ({ ...prev, ...customEvent.detail }));
      } else {
        fetchUserSettings().then(setProfile).catch(() => {});
      }
    };
    window.addEventListener("nilaa_profile_updated", handleProfileUpdated);

    return () => {
      subscription.unsubscribe();
      window.removeEventListener("nilaa_profile_updated", handleProfileUpdated);
    };
  }, []);

  const handleStartInstant = async () => {
    setIsStarting(true);
    const code = generateMeetingCode();
    if (typeof window !== "undefined") {
      sessionStorage.setItem(`nilaa_host_${code}`, "1");
    }
    try {
      await fetch("/api/meetings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, title: `Meeting ${code}` }),
      });
    } catch (err) {
      console.warn("Could not register meeting room:", err);
    }
    toast.success(`Meeting room created: ${code}`);
    router.push(`/${code}?host=1`);
  };

  const handleJoinWithCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = normalizeMeetingCode(meetingCode);
    if (!cleanCode || cleanCode.length < 4) {
      setIsInvalidModalOpen(true);
      return;
    }
    setIsCheckingCode(true);
    try {
      const res = await fetch(`/api/meetings?code=${encodeURIComponent(cleanCode)}`);
      const data = await res.json();
      if (!res.ok || !data.valid) {
        setIsInvalidModalOpen(true);
        setIsCheckingCode(false);
        return;
      }
      router.push(`/${cleanCode}`);
    } catch {
      router.push(`/${cleanCode}`);
    } finally {
      setIsCheckingCode(false);
    }
  };

  return (
    <div
      lang={locale}
      className="relative min-h-[100dvh] flex flex-col selection:bg-sky-200 selection:text-sky-900 overflow-x-hidden"
    >
      {/* Ambient Sky Background (GPU-composited: full vertical coverage on desktop, natural cover on mobile) */}
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-top md:bg-[length:100%_100%] md:bg-center bg-no-repeat transform-gpu will-change-transform"
        style={{
          backgroundImage: "url('/background.jpg')",
          backgroundColor: "#BAE6FD",
        }}
      />
      {/* Soft airy lightening wash - gently lifts and softens the background for an effortless, lighter feel */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-white/20 sm:bg-white/15 backdrop-blur-[0.5px]" />

      {/* Transparent Navbar - Completely seamless with landing page background */}
      <header className="relative z-10 w-full bg-transparent">
        <div className="max-w-6xl mx-auto w-full flex h-20 sm:h-22 items-center justify-between px-6 sm:px-8">
          <Link href="/" className="flex items-center gap-3 group">
            {/* Logo 1.2x larger (44px) - aligned inward to max-w-6xl content grid */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full overflow-hidden transition-transform duration-200 group-hover:scale-105 shadow-sm border border-white/60">
              <Image
                src="/nilaa-logo.jpg"
                alt="Nilaa RTC Logo"
                width={44}
                height={44}
                className="object-cover w-full h-full"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-sans text-xl font-medium tracking-tight text-slate-800 flex items-center gap-1.5">
                Nilaa <span className="text-sky-600 font-normal">RTC</span>
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6 lg:gap-8">
            {/* Center links: Product, Solutions, About */}
            <div className="flex items-center gap-6">
              <a
                href="#how-nilaa-helps"
                className="font-sans text-sm font-medium text-[#0F172A] hover:text-[#2F7FCB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB] rounded-md px-1.5 py-1"
              >
                {copy.nav.product}
              </a>
              <a
                href="#solutions"
                className="font-sans text-sm font-medium text-[#0F172A] hover:text-[#2F7FCB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB] rounded-md px-1.5 py-1"
              >
                {copy.nav.solutions}
              </a>
              <Link
                href="/about"
                className="font-sans text-sm font-medium text-[#0F172A] hover:text-[#2F7FCB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB] rounded-md px-1.5 py-1"
              >
                {copy.nav.about}
              </Link>
            </div>

            {/* Right controls: Auth + KH/EN Toggle + Get for Windows */}
            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/home"
                  className="font-sans text-sm font-medium text-[#0F172A] hover:text-[#2F7FCB] transition-colors cursor-pointer flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB] rounded-md px-2 py-1"
                >
                  <Video className="h-4 w-4" />
                  <span>{copy.nav.goToMeetings}</span>
                </Link>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-white/90 text-xs text-[#0F172A] shadow-xs">
                  <div className="h-5 w-5 rounded-full overflow-hidden bg-sky-100 flex items-center justify-center text-[10px] text-[#0F172A] font-bold shrink-0">
                    {profile?.avatarUrl ? (
                      <img src={profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                    ) : (
                      <User className="h-3 w-3 text-[#2F7FCB] shrink-0" />
                    )}
                  </div>
                  <span className="truncate max-w-[120px] font-medium">
                    {profile?.displayName || user.user_metadata?.display_name || user.email?.split("@")[0]}
                  </span>
                </div>
                <div
                  role="group"
                  aria-label={copy.nav.langToggleLabel}
                  className="inline-flex items-center rounded-full bg-white/75 backdrop-blur-md border border-white/90 p-0.5 text-xs font-medium shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setLocale("km")}
                    aria-pressed={locale === "km"}
                    className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB] ${
                      locale === "km" ? "bg-[#0F172A] text-white" : "text-[#0F172A] hover:text-[#2F7FCB]"
                    }`}
                  >
                    {copy.nav.langKm}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    aria-pressed={locale === "en"}
                    className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB] ${
                      locale === "en" ? "bg-[#0F172A] text-white" : "text-[#0F172A] hover:text-[#2F7FCB]"
                    }`}
                  >
                    {copy.nav.langEn}
                  </button>
                </div>
                <InstallPwaButton variant="nav" />
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="font-sans text-sm font-medium text-[#0F172A] hover:text-[#2F7FCB] transition-colors cursor-pointer select-none whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB] rounded-md px-2.5 py-1.5"
                >
                  {copy.nav.login}
                </Link>

                <Link
                  href="/signup"
                  className="font-sans text-sm font-medium bg-[#0F172A] hover:bg-slate-800 text-white px-4 py-2 rounded-full shadow-xs transition-colors cursor-pointer select-none whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB]"
                >
                  {copy.nav.signup}
                </Link>

                <div
                  role="group"
                  aria-label={copy.nav.langToggleLabel}
                  className="inline-flex items-center rounded-full bg-white/75 backdrop-blur-md border border-white/90 p-0.5 text-xs font-medium shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => setLocale("km")}
                    aria-pressed={locale === "km"}
                    className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB] ${
                      locale === "km" ? "bg-[#0F172A] text-white" : "text-[#0F172A] hover:text-[#2F7FCB]"
                    }`}
                  >
                    {copy.nav.langKm}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    aria-pressed={locale === "en"}
                    className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB] ${
                      locale === "en" ? "bg-[#0F172A] text-white" : "text-[#0F172A] hover:text-[#2F7FCB]"
                    }`}
                  >
                    {copy.nav.langEn}
                  </button>
                </div>

                <InstallPwaButton variant="nav" />
              </div>
            )}
          </nav>

          {/* Mobile/Tablet Hamburger Button (Clean transparent without white background) */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2 rounded-xl text-slate-800 hover:text-slate-950 transition-colors cursor-pointer active:scale-90"
              aria-label="Open mobile menu"
            >
              <Menu className="h-6 w-6 stroke-[2]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile/Tablet Slide-Over Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-xs lg:hidden"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[78%] sm:w-[50%] md:w-[38%] max-w-sm bg-white/95 backdrop-blur-xl border-l border-sky-100 shadow-2xl flex flex-col justify-between p-6 lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="h-8 w-8 rounded-full overflow-hidden shadow-xs border border-white">
                      <Image
                        src="/nilaa-logo.jpg"
                        alt="Nilaa RTC"
                        width={32}
                        height={32}
                        className="object-cover w-full h-full"
                      />
                    </div>
                    <span className="font-sans text-base font-medium text-slate-800">
                      Nilaa <span className="text-sky-600 font-normal">RTC</span>
                    </span>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-3 pt-6">
                  {/* Section anchor links + About */}
                  <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                    <a
                      href="#how-nilaa-helps"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-2.5 px-3 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-sky-50 hover:text-[#2F7FCB] transition-colors"
                    >
                      {copy.nav.product}
                    </a>
                    <a
                      href="#solutions"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-2.5 px-3 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-sky-50 hover:text-[#2F7FCB] transition-colors"
                    >
                      {copy.nav.solutions}
                    </a>
                    <Link
                      href="/about"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="py-2.5 px-3 rounded-xl text-sm font-medium text-[#0F172A] hover:bg-sky-50 hover:text-[#2F7FCB] transition-colors"
                    >
                      {copy.nav.about}
                    </Link>
                  </div>

                  {/* Language Toggle (KH / EN) */}
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 border border-slate-200/80">
                    <span className="text-xs font-medium text-slate-600">{copy.nav.langToggleLabel}</span>
                    <div
                      role="group"
                      aria-label={copy.nav.langToggleLabel}
                      className="inline-flex items-center rounded-full bg-white border border-slate-200 p-0.5 text-xs font-medium"
                    >
                      <button
                        type="button"
                        onClick={() => setLocale("km")}
                        aria-pressed={locale === "km"}
                        className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                          locale === "km" ? "bg-[#0F172A] text-white" : "text-[#0F172A]"
                        }`}
                      >
                        {copy.nav.langKm}
                      </button>
                      <button
                        type="button"
                        onClick={() => setLocale("en")}
                        aria-pressed={locale === "en"}
                        className={`px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                          locale === "en" ? "bg-[#0F172A] text-white" : "text-[#0F172A]"
                        }`}
                      >
                        {copy.nav.langEn}
                      </button>
                    </div>
                  </div>
                  {user ? (
                    <>
                      <div className="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-100 mb-2">
                        <div className="text-[11px] font-medium uppercase tracking-wider text-sky-600">
                          Signed in as
                        </div>
                        <div className="flex items-center gap-2.5 mt-1.5">
                          <div className="h-7 w-7 rounded-full overflow-hidden bg-white border border-sky-200 flex items-center justify-center text-xs font-bold text-blue-600 shrink-0">
                            {profile?.avatarUrl ? (
                              <img src={profile.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                              <span>{(profile?.displayName || user.user_metadata?.display_name || user.email || "U").charAt(0).toUpperCase()}</span>
                            )}
                          </div>
                          <div className="font-semibold text-sm text-slate-900 truncate">
                            {profile?.displayName || user.user_metadata?.display_name || user.email?.split("@")[0]}
                          </div>
                        </div>
                        {user.email && (
                          <div className="text-xs text-slate-500 font-normal truncate mt-1 flex items-center gap-1.5 pl-0.5">
                            <Mail className="h-3 w-3 text-slate-400 shrink-0" />
                            <span className="truncate">{user.email}</span>
                          </div>
                        )}
                      </div>

                      <Link
                        href="/home"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="w-full"
                      >
                        <button className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-blue-600 text-white font-medium text-sm shadow-sm hover:bg-blue-700 transition-colors cursor-pointer">
                          <Video className="h-4 w-4" />
                          <span>Go to Meetings</span>
                        </button>
                      </Link>

                      <div className="pt-2">
                        <InstallPwaButton className="w-full justify-center" />
                      </div>
                    </>
                  ) : (
                    <>
                      <Link
                        href="/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="w-full"
                      >
                        <button className="w-full py-3 px-4 rounded-xl text-sky-950 bg-sky-50/70 hover:bg-sky-100/70 border border-sky-200/80 font-medium text-sm transition-colors text-left flex items-center justify-between cursor-pointer">
                          <span>Log In</span>
                          <ArrowRight className="h-4 w-4 text-sky-600" />
                        </button>
                      </Link>

                      <Link
                        href="/signup"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="w-full"
                      >
                        <button className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm shadow-sm transition-colors text-left flex items-center justify-between cursor-pointer">
                          <span>Sign Up</span>
                          <ArrowRight className="h-4 w-4 text-white/80" />
                        </button>
                      </Link>

                      <div className="pt-2">
                        <InstallPwaButton className="w-full justify-center" />
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 text-[11px] text-slate-400 font-light text-center">
                © 2026 Nilaa RTC • Real-time WebRTC conferencing
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <main className="relative z-10 flex-1 flex flex-col">
        {/* Hero Section */}
        <section className="relative px-4 sm:px-6 pt-10 sm:pt-14 pb-20 max-w-4xl mx-auto w-full text-center flex flex-col items-center">
          {/* Quick Actions Bar - Placed at Top per sketch */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="w-full max-w-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 p-2 rounded-[22px] bg-white/90 border border-white/90 backdrop-blur-md shadow-2xl shadow-sky-900/10"
          >
            <button
              onClick={handleStartInstant}
              disabled={isStarting}
              className="flex-1 flex items-center justify-center gap-2.5 text-sm sm:text-base font-medium px-5 py-3 rounded-[16px] bg-gradient-to-b from-sky-400 to-sky-600 hover:from-sky-500 hover:to-sky-700 active:scale-[0.98] text-white disabled:opacity-60 transition-all shadow-sm cursor-pointer"
            >
              {isStarting ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                  <span>{copy.hero.entering}</span>
                </div>
              ) : (
                <>
                  <Video className="h-4.5 w-4.5" />
                  <span>{copy.hero.startInstant}</span>
                </>
              )}
            </button>

            <div className="hidden sm:block h-8 w-[1px] bg-sky-200/80 my-auto" />

            <form
              onSubmit={handleJoinWithCode}
              className="flex items-center gap-2 flex-1"
            >
              <div className="relative flex-1 min-w-[135px]">
                <Keyboard className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder={copy.hero.codePlaceholder}
                  aria-label={copy.hero.codePlaceholder}
                  value={meetingCode}
                  onChange={(e) => setMeetingCode(e.target.value.toUpperCase())}
                  className="w-full h-11 pl-9 pr-3 uppercase tracking-wider font-mono text-xs sm:text-sm rounded-[14px] border border-sky-200/80 bg-white text-gray-800 placeholder:text-gray-400 placeholder:normal-case placeholder:tracking-normal focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent font-normal"
                />
              </div>
              <button
                type="submit"
                className="shrink-0 px-4 h-11 rounded-[14px] bg-[#0F172A] hover:bg-slate-800 text-white font-medium text-xs sm:text-sm transition-colors shadow-xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2F7FCB]"
              >
                {copy.hero.join}
              </button>
            </form>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-14 sm:mt-16 font-sans text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight text-slate-900 leading-[1.18] max-w-3xl"
          >
            {copy.hero.headlineStart}{" "}
            <span className="text-sky-500 font-medium">
              {copy.hero.headlineHighlight}
            </span>
          </motion.h1>

          {/* Subtitle / Description */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="mt-6 text-base sm:text-lg md:text-xl text-slate-700 font-normal max-w-2xl leading-relaxed"
          >
            {copy.hero.subtext}
          </motion.p>
        </section>

        {/* Pass 2: Demo Spot (Section 4.2) */}
        <FadeUpSection
          id="demo"
          className="px-4 sm:px-6 pb-14 md:pb-24 max-w-[1200px] mx-auto w-full"
        >
          <DemoSpot
            chipAudio={copy.demo.chipAudio}
            chipNetwork={copy.demo.chipNetwork}
            placeholderLabel={copy.demo.placeholderLabel}
            placeholderAlt={copy.demo.placeholderAlt}
          />
        </FadeUpSection>

        {/* Pass 3: How Nilaa Helps (Section 4.3) */}
        <FadeUpSection
          id="how-nilaa-helps"
          className="px-4 sm:px-6 py-14 md:py-24 max-w-[1200px] mx-auto w-full"
        >
          <HowNilaaHelps copy={copy.howItHelps} />
        </FadeUpSection>

        <FadeUpSection
          id="instant-notes"
          className="px-4 sm:px-6 py-14 md:py-24 max-w-[1200px] mx-auto w-full"
        >
          <h2 className="sr-only">{copy.instantNotes.title}</h2>
        </FadeUpSection>

        <FadeUpSection
          id="solutions"
          className="px-4 sm:px-6 py-14 md:py-24 max-w-[1200px] mx-auto w-full"
        >
          <h2 className="sr-only">{copy.audience.title}</h2>
        </FadeUpSection>

        <FadeUpSection
          id="small-features"
          className="px-4 sm:px-6 py-10 max-w-[1200px] mx-auto w-full"
        >
          <span className="sr-only">{copy.smallFeatures.prefix}</span>
        </FadeUpSection>

        <FadeUpSection
          id="final-cta"
          className="px-4 sm:px-6 py-14 md:py-24 max-w-[1200px] mx-auto w-full"
        >
          <h2 className="sr-only">{copy.finalCta.headline}</h2>
        </FadeUpSection>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-sky-100/70 bg-white/50 backdrop-blur-xs py-6 px-4 text-center text-xs text-slate-500">
        <p>© 2026 Nilaa RTC. Real-time video conferencing for professionals & friends.</p>
      </footer>

      {/* Centered Meeting Code Invalid / Unavailable Modal */}
      <InvalidCodeModal
        isOpen={isInvalidModalOpen}
        onClose={() => setIsInvalidModalOpen(false)}
        initialCode={meetingCode}
      />
    </div>
  );
}
