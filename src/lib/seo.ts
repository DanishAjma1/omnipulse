export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://omnipulse.io";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "OmniPulse",
    url: SITE_URL,
    logo: `${SITE_URL}/icon-192.png`,
    description:
      "Unified marketing operations platform for scaling agencies, automated local ads, CRM Kanban pipelines, 400vh+ Scroll-Story funnels, Worker-Thread SEO audits, and white-label client portals.",
    sameAs: ["https://github.com/DanishAjma1/omnipulse"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "technical support",
        email: "support@omnipulse.io",
        availableLanguage: ["English"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "sales@omnipulse.io",
        availableLanguage: ["English"],
      },
    ],
  };
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "OmniPulse Agency Console",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description:
      "BYOK multi-tenant marketing agency console unifying Google Ads MCC, Meta Marketing API, CRM Deals Kanban, Contacts 360°, 400vh+ Scroll-Story Funnels, Worker-Thread SEO Audits, Resend Outreach, and rationed Client Portals.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
      description:
        "Free BYOK multi-tenant onboarding with zero credit card or subscription checkout gate.",
    },
  };
}

export function breadcrumbJsonLd(
  items: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function faqPageJsonLd(
  faqs: Array<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function docsHowToJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Connect Google Ads Developer Token, OAuth Client ID/Secret & Pull MCC Analytics in OmniPulse",
    description:
      "Step-by-step guide to obtaining a Google Ads MCC Developer Token, creating Google Cloud OAuth 2.0 credentials, encrypting keys with AES-256-GCM, and syncing 3-tier Google Ads analytics.",
    totalTime: "PT5M",
    step: [
      {
        "@type": "HowToStep",
        position: 1,
        name: "Obtain your Google Ads Developer Token & 10-digit MCC ID",
        text: "Open your Google Ads Manager Account (MCC), navigate to Admin -> Setup -> API Center, register for API access, and copy your 20-32 character Developer Token and XXX-XXX-XXXX MCC ID.",
      },
      {
        "@type": "HowToStep",
        position: 2,
        name: "Create Google Cloud OAuth 2.0 Client ID and Client Secret",
        text: "In Google Cloud Console, enable the Google Ads API, configure the OAuth consent screen with the adwords scope, publish to production, and create a Web Application OAuth client with /api/v1/auth/google/callback as the redirect URI.",
      },
      {
        "@type": "HowToStep",
        position: 3,
        name: "Vault credentials and sync MCC hierarchy telemetry",
        text: "Save your MCC ID and Developer Token in OmniPulse Settings (encrypted via AES-256-GCM), connect Google OAuth, and run Sync MCC to pull rolling 30-day Campaign, Ad Group, RSA, and Performance Max telemetry.",
      },
    ],
  };
}

export function servicePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "OmniPulse Agency Operations & Ad Automation Platform",
    provider: {
      "@type": "Organization",
      name: "OmniPulse",
      url: SITE_URL,
    },
    serviceType: "Marketing Agency SaaS & Ad Operations Infrastructure",
    areaServed: "Worldwide",
    description:
      "Google Ads MCC and Meta 3-tier campaign management, CRM Deals Kanban, Contacts 360° with 1-click SEO audits, 400vh+ Scroll-Story Funnels, Resend cold outreach, and rationed white-label client portals.",
  };
}
