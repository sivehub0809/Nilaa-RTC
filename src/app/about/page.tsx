import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#6BA6E0]/25 via-[#A8D2F7]/20 to-[#FDF3E3] text-[#0F172A] flex flex-col">
      <header className="max-w-[1200px] mx-auto w-full px-6 py-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-full overflow-hidden border border-white/70 shadow-xs">
            <Image
              src="/nilaa-logo.jpg"
              alt="Nilaa RTC Logo"
              width={36}
              height={36}
              className="object-cover w-full h-full"
            />
          </div>
          <span className="font-sans text-lg font-medium tracking-tight text-[#0F172A]">
            Nilaa <span className="text-[#2F7FCB]">RTC</span>
          </span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F172A] hover:text-[#2F7FCB] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to home</span>
        </Link>
      </header>

      <main className="flex-1 max-w-2xl mx-auto w-full px-6 py-16">
        <div className="rounded-[28px] bg-white/90 backdrop-blur-md p-8 sm:p-10 shadow-xl shadow-sky-900/5 border border-white">
          <h1 className="font-sans text-3xl font-medium tracking-tight text-[#0F172A]">
            About Nilaa RTC
          </h1>
          <p className="mt-4 text-base text-[#64748B] leading-relaxed">
            Nilaa RTC is an online meeting platform for tutors, recruiters, and teams, built for
            Khmer and English speakers.
          </p>
          <p className="mt-4 text-sm text-[#64748B]">
            More details coming soon.
          </p>
        </div>
      </main>
    </div>
  );
}
