import type { Metadata } from "next";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Security, Zero-Knowledge Vault & System Trust",
  description:
    "Inspect OmniPulse security architecture: AES-256-GCM zero-knowledge API token encryption, strict multi-tenant PostgreSQL isolation, Admin/Manager/Client RBAC guardrails, sandboxed funnel rendering, and 99.99% API uptime.",
  alternates: {
    canonical: "/security",
  },
  openGraph: {
    title: "OmniPulse Security • Zero-Knowledge Encryption & Multi-Tenant Isolation",
    description:
      "Built for agencies and global brands managing high-spend Google Ads MCC and Meta portfolios with absolute data ownership.",
    url: `${SITE_URL}/security`,
  },
};

export default function SecurityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Security", path: "/security" },
        ])}
      />
      {children}
    </>
  );
}
