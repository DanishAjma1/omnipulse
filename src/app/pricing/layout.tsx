import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "Workspace Editions & Plans • Free BYOK Onboarding, Agency Scale & Enterprise",
  description:
    "Compare OmniPulse workspace editions for local businesses, scaling marketing agencies, and global brands, featuring zero subscription checkout friction, BYOK credential ownership, 400vh+ Scroll-Story Funnels, and white-label client portals.",
  alternates: {
    canonical: "/pricing",
  },
  keywords: [
    "marketing agency workspace editions",
    "BYOK Google Ads MCC platform",
    "white-label client portal tiers",
    "automated local business ads workspace",
    "enterprise CRM syncing data ownership",
  ],
  openGraph: {
    type: "website",
    url: `${SITE_URL}/pricing`,
    siteName: "OmniPulse",
    title:
      "OmniPulse Workspace Editions • Free BYOK Launch, Agency Pro & Enterprise",
    description:
      "Launch your encrypted OmniPulse workspace with zero credit card or subscription lock-in.",
  },
};

const PRICING_FAQS = [
  {
    question: "Is a credit card or subscription workflow required to launch?",
    answer:
      "No. You can launch your OmniPulse workspace right now with zero credit card capture and zero subscription checkout steps. Simply verify your email via 6-digit OTP on /register and connect your encrypted BYOK credentials.",
  },
  {
    question: "How does Bring-Your-Own-Key (BYOK) keep costs predictable?",
    answer:
      "Instead of marking up your ad spend, email volume, or team seats, OmniPulse connects directly to your own Google Ads Developer Token, Meta System Token, Resend API key, and Vercel Blob store—encrypted at rest with AES-256-GCM.",
  },
  {
    question: "Can I invite Managers without exposing sensitive client financials?",
    answer:
      "Yes. Agency Pro and Enterprise support optional Manager accounts that can run daily campaigns, 400vh+ Scroll-Story Funnels, SEO crawls, and Outreach—while strict server-side RBAC blocks access to credential vaults and cross-client financial deep-dives.",
  },
  {
    question: "How do Client Portals protect my agency's other accounts?",
    answer:
      "When you create a Client login in /admin/clients, you grant explicit ClientAdAllocation scopes (one ad account or specific campaigns). Every client analytics request runs enforceClientScope before querying Google or Meta.",
  },
];

export default function PricingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={faqPageJsonLd(PRICING_FAQS)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ])}
      />
      {children}
    </>
  );
}
