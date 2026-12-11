import type { Metadata } from "next";
import { LandingClient } from "@/components/landing/landing-client";

export const metadata: Metadata = {
  title: "Nilaa RTC | Meetings where you just talk, and nothing gets lost",
  description:
    "Video calls for tutors and recruiters, with live captions, translation, and an AI report when the call ends.",
  openGraph: {
    title: "Nilaa RTC | Meetings where you just talk, and nothing gets lost",
    description:
      "Video calls for tutors and recruiters, with live captions, translation, and an AI report when the call ends.",
    type: "website",
    siteName: "Nilaa RTC",
  },
};

export default function LandingPage() {
  return <LandingClient />;
}
