import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Launch Free BYOK Workspace • Multi-Tenant Onboarding",
  description:
    "Provision your isolated OmniPulse workspace in minutes with 6-digit email OTP verification and AES-256-GCM encrypted Google Ads MCC credentials—no credit card required.",
  alternates: {
    canonical: "/register",
  },
  robots: {
    index: false,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/register`,
    siteName: "OmniPulse",
    title: "Register on OmniPulse • Launch Your Encrypted Agency Workspace",
    description:
      "Verify your work email, seal your Google Ads MCC credentials with AES-256-GCM, and launch your Agency Console immediately.",
  },
};

export default function RegisterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
