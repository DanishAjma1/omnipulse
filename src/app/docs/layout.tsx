import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, docsHowToJsonLd, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Documentation & Agency Console Guide",
  description:
    "Interactive scroll-story guide and module documentation for the OmniPulse Agency Console: Google Ads Developer Token & OAuth Client ID/Secret setup, MCC analytics sync, CRM Kanban, 400vh+ Scroll-Story Funnels, Worker-Thread SEO Audits, Resend Outreach, and Admin/Manager/Client RBAC.",
  alternates: {
    canonical: "/docs",
  },
  openGraph: {
    title: "OmniPulse Documentation & Interactive Console Playbook",
    description:
      "Master every Agency Console workflow, from AES-256-GCM BYOK onboarding and Google Ads MCC syncing to CRM Kanban, Scroll-Story Funnels, SEO crawlers, and rationed Client Portals.",
    url: `${SITE_URL}/docs`,
  },
};

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={docsHowToJsonLd()} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Docs & Guide", path: "/docs" },
        ])}
      />
      {children}
    </>
  );
}
