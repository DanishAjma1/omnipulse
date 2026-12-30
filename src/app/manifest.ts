import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "OmniPulse • Agency Operations & Ad Automation",
    short_name: "OmniPulse",
    description:
      "Unified BYOK marketing agency platform: Google Ads MCC, Meta Ads, CRM Kanban, 400vh+ Scroll-Story Funnels, Worker-Thread SEO Audits, Resend Outreach, and White-Label Client Portals.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0A",
    theme_color: "#4f46e5",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
