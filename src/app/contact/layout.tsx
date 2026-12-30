import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contact Solutions Engineering • Multi-MCC, CRM Sync & White-Label Setup",
  description:
    "Connect with OmniPulse solutions architects to configure white-label client portals, local lead automation pipelines, or enterprise CRM syncing and BigQuery data ownership.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/contact`,
    siteName: "OmniPulse",
    title: "Contact OmniPulse • Solutions Engineering & Enterprise Onboarding",
    description:
      "Speak directly with our solutions engineers about Google Ads MCC scaling, custom CNAME white-label portals, and enterprise data ownership.",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      {children}
    </>
  );
}
