"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const DOC_TOPICS = [
  {
    id: "onboarding-byok",
    title: "Architecture & BYOK Onboarding",
    lead: "Multi-tenant agency isolation with Bring-Your-Own-Key (BYOK) encryption.",
    sections: [
      {
        heading: "Two-Step Registration & Email OTP",
        body: "New agency tenants register at /register. Step 1 dispatches a 6-digit verification code via the local-array SMTP queue (falling back to Resend if configured). Step 2 collects your 10-digit Google Ads MCC ID, Developer Token, and Gemini API Key, encrypting all credentials at rest using AES-256-GCM before provisioning your Admin account.",
      },
      {
        heading: "Global Client Scope",
        body: "Every workspace view, Campaigns, CRM, and Analytics, respects the global Client Scope selector in the top header, allowing account managers to switch between All Clients or a single client company instantaneously.",
      },
    ],
  },
  {
    id: "team-roles-limits",
    title: "Team, Custom Roles & Limits",
    lead: "Granular role-based access control (RBAC) for specialized agency employees.",
    sections: [
      {
        heading: "Editable Agency Role Presets",
        body: "Under Administration → Team, Roles & Limits (/admin/team), Admins can use built-in presets, SEO Developer, Outreach & Automation, Media Buyer (Ads), and Content & Social Manager, or define custom roles from scratch.",
      },
      {
        heading: "Multi-Role Assignment & Dummy Passwords",
        body: "Employees can be assigned multiple roles simultaneously; their effective permissions are the union of allowed modules and the highest allowed usage limit across assigned roles. Admins can generate a one-click dummy password with a forced password-change flag for fast onboarding.",
      },
      {
        heading: "Per-Role Usage Caps",
        body: "Each role supports configurable limits for daily SEO crawls, daily outreach emails, maximum funnels, maximum scheduled posts, and record deletion permissions.",
      },
    ],
  },
  {
    id: "ads-workspace",
    title: "Unified Ads Workspace",
    lead: "Cross-platform Google Ads and Meta Ads management in a single tabbed hierarchy.",
    sections: [
      {
        heading: "4-Tier Tabbed Navigation",
        body: "The Ads Workspace (/campaigns/workspace) unifies Campaigns, Ad Groups / Ad Sets, Ads & Creatives, and Asset Groups (PMax) with URL-synced tabs so teams can drill down without losing context.",
      },
      {
        heading: "Campaign Studio & MCC Sync",
        body: "Launch Google Search, Performance Max, Smart Campaigns, or Meta Campaigns/AdSets/Ads from /campaigns/create. Automated nightly syncs (01:00) and on-demand MCC syncs keep spend, ROAS, CPA, and conversion telemetry current.",
      },
    ],
  },
  {
    id: "client-portals-approvals",
    title: "Client Portals & Approvals",
    lead: "White-labeled, rationed client visibility with structured deliverable sign-offs.",
    sections: [
      {
        heading: "Rationed Ad-Account Access",
        body: "Admins provision client logins under /admin/clients and grant visibility to specific Google or Meta ad accounts or individual campaigns. Clients only see data explicitly allocated to them.",
      },
      {
        heading: "Deliverable Approvals & Change Requests",
        body: "Inside /portal/analytics, clients can switch between Ad Performance, Approvals (to Approve or Request Changes with a note on items in CLIENT_REVIEW), and Request Campaign Change tickets.",
      },
    ],
  },
  {
    id: "crm-and-leads",
    title: "CRM Contacts & Quote Inbox",
    lead: "Centralized client records, external meeting links, and public quote intake.",
    sections: [
      {
        heading: "Contacts 360° & External Meetings",
        body: "Manage leads and client contacts in /crm/contacts with full activity timelines. Attach external meeting links (Google Meet, Microsoft Teams, Zoom, or Calendly) directly to deals and tasks for one-click joining.",
      },
      {
        heading: "Public Quote Form",
        body: "Unauthenticated prospects can submit project briefs and file attachments via /request-quote, which route directly into the agency Quote Form Inbox (/admin/leads).",
      },
    ],
  },
  {
    id: "funnel-studio",
    title: "Scroll-Story Funnel Studio",
    lead: "High-converting 400vh+ landing funnels with live iframe preview and Vercel Blob media.",
    sections: [
      {
        heading: "Dedicated List & Streamlined Creator",
        body: "Browse, search, and preview all funnels in /admin/funnels, or create a new funnel in /admin/funnels/new with a clear mode banner so you always know whether you are creating or editing.",
      },
      {
        heading: "3x3x3 Layout Variants & 6 Color Themes",
        body: "Customize every funnel with 3 Navbar designs (Elastic max-w-9/12, Full-Screen Minimal, Frosted Glass), 3 Hero layouts (Background Picture, 2-Aside Content + Pic, Content-Heavy), 3 Footer designs, and 6 modern color themes.",
      },
    ],
  },
  {
    id: "seo-and-outreach",
    title: "SEO Crawler & Email Outreach",
    lead: "Worker-thread technical SEO audits and rate-limited cold email campaigns.",
    sections: [
      {
        heading: "Asynchronous SEO Audits",
        body: "Enqueue multi-page website crawls in /admin/seo powered by a bounded Worker Thread pool. Inspect issues in a slide-over drawer and export CSV or sitemap.xml reports.",
      },
      {
        heading: "Tracked Email Outreach",
        body: "Import contacts, compose sequences, and monitor open, click, and unsubscribe events in /admin/outreach backed by Resend and Svix-verified webhooks.",
      },
    ],
  },
];

export default function DocsPage() {
  const [activeId, setActiveId] = useState<string>(DOC_TOPICS[0].id);

  useEffect(() => {
    const hash = window.location.hash.replace("#", "");
    if (hash && DOC_TOPICS.some((t) => t.id === hash)) {
      setActiveId(hash);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0.05 }
    );

    for (const topic of DOC_TOPICS) {
      const el = document.getElementById(topic.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-24 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="max-w-3xl space-y-3 border-b border-zinc-200 pb-10 dark:border-zinc-800">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
              Documentation &amp; Reference
            </p>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              OmniPulse Agency Console Guide
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Complete feature-by-feature reference for configuring your multi-tenant workspace,
              scoping employee roles, and operating client campaigns.
            </p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <aside className="lg:col-span-4">
              <nav
                aria-label="Documentation topics"
                className="sticky top-28 space-y-1 border-l-2 border-zinc-200 pl-4 dark:border-zinc-800"
              >
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                  Features &amp; Modules
                </p>
                {DOC_TOPICS.map((topic) => {
                  const isActive = activeId === topic.id;
                  return (
                    <a
                      key={topic.id}
                      href={`#${topic.id}`}
                      onClick={() => setActiveId(topic.id)}
                      className={`block rounded-md px-2 py-1.5 text-sm transition ${
                        isActive
                          ? "bg-indigo-50 font-semibold text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400"
                          : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white"
                      }`}
                    >
                      {topic.title}
                    </a>
                  );
                })}
              </nav>
            </aside>

            <div className="space-y-16 lg:col-span-8">
              {DOC_TOPICS.map((topic) => (
                <article
                  key={topic.id}
                  id={topic.id}
                  className="scroll-mt-28 border-b border-zinc-200 pb-14 last:border-0 dark:border-zinc-800"
                >
                  <h2 className="text-2xl font-bold tracking-tight">{topic.title}</h2>
                  <p className="mt-2 text-sm font-medium text-indigo-600 dark:text-indigo-400">
                    {topic.lead}
                  </p>

                  <div className="mt-6 space-y-6">
                    {topic.sections.map((sec) => (
                      <div key={sec.heading} className="space-y-1.5">
                        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                          {sec.heading}
                        </h3>
                        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {sec.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
