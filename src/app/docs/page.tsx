"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const DOC_TOPICS = [
  {
    id: "onboarding-byok",
    title: "Architecture & BYOK Onboarding",
    lead: "Zero-shared-credential multi-tenant agency isolation with Bring-Your-Own-Key (BYOK) encryption.",
    sections: [
      {
        heading: "Two-Step Registration & Email OTP",
        body: "New agency tenants register at /register. Step 1 dispatches a 6-digit verification code via the SMTP mail queue. Step 2 collects your 10-digit Google Ads MCC ID, Developer Token, and optional Gemini API Key, encrypting every tenant secret at rest using AES-256-GCM in PostgreSQL before provisioning your Admin account.",
      },
      {
        heading: "Global Client Scope & Live Notification Bell",
        body: "Every workspace view, Campaigns, CRM, and Analytics, respects the global Client Scope selector in the top header. Real-time unread notification badges and audio alerts notify operators immediately on incoming funnel leads, client change requests, MCC sync completions, live funnel publishes, and completed SEO audits.",
      },
    ],
  },
  {
    id: "control-room-analytics",
    title: "Executive Control Room & 8-Color Telemetry",
    lead: "Whole-platform summary charts separated cleanly from dedicated client ad account pulls.",
    sections: [
      {
        heading: "Executive Control Room (/admin/dashboard)",
        body: "Your opening dashboard presents a unified, multi-color 8-palette summary across the entire agency workspace: Revenue Pipeline by Stage, Trello Team Tasks Velocity, Funnel Conversion & Lead Attribution, SEO Health & Outreach Delivery, and 14-day Cross-Platform Activity.",
      },
      {
        heading: "Dedicated Client Analytics & MCC Sync (/admin/analytics)",
        body: "Pulling Google Ads MCC sub-account analytics and drilling into client-by-client spend, ROAS, CPA, and conversion curves lives on its own dedicated Client Analytics page so the Executive Control Room stays fast and focused.",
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
        body: "Under Administration -> Team & Managers (/admin/team), Admins can use built-in presets, SEO Developer, Outreach & Automation, Media Buyer (Ads), and Content & Social Manager, or define custom roles from scratch.",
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
    lead: "Cross-platform Google Ads and Meta Ads management in a nested 4-tier hierarchy.",
    sections: [
      {
        heading: "4-Tier Nested Hierarchy",
        body: "The Ads Workspace (/campaigns/workspace) nests Campaigns (/campaigns), Ad Groups (/ad-groups), Ads & Creatives (/ads), and Asset Groups for PMax (/asset-groups) cleanly so media buyers drill down from high-level spend to individual creatives without losing context.",
      },
      {
        heading: "Campaign Studio & MCC Sync",
        body: "Launch Google Search, Performance Max, Smart Campaigns, or Meta Campaigns, Ad Sets, and Ads from /campaigns/create. Automated nightly syncs (01:00) and on-demand MCC syncs keep spend, ROAS, CPA, and conversion telemetry current.",
      },
    ],
  },
  {
    id: "crm-and-leads",
    title: "Lead Contacts 360°, Deals & Trello Tasks",
    lead: "End-to-end agency CRM pipeline from lead intake and multi-currency deals to Trello-grade delivery boards.",
    sections: [
      {
        heading: "Lead Contacts & Client Registration 360° (/crm/contacts)",
        body: "Track every prospect and registered client in one unified 360° directory with KPI summary cards, UTM/GCLID funnel attribution badges, Meeting Requested slot alerts, activity timelines, and proof-backed SMTP outreach directly from the 360° slide-over drawer.",
      },
      {
        heading: "Multi-Currency Deals Pipeline & 1-Click Playbooks (/crm/deals)",
        body: "Manage opportunities across non-overlapping Kanban columns or table views with deal purpose, multi-currency budgets (USD, EUR, GBP, PKR, AED, CAD, AUD), searchable lead contact linking, priority badges, and target close dates. Spawn a 4-card Trello delivery playbook or convert a won deal into a Portal Client with an automated SMTP welcome email in one click.",
      },
      {
        heading: "Trello-Grade Team Tasks Workspace (/crm/tasks)",
        body: "Coordinate employee execution across Todo, In Progress, Blocked, Client Review, and Done columns (plus Calendar view). Every card supports color covers, custom labels, checklists with progress bars, file/link attachments, threaded @team comments that trigger Notification Bell alerts, reusable card templates, and rich work-completed descriptions.",
      },
      {
        heading: "Public Quote Form (/request-quote)",
        body: "Unauthenticated prospects can submit custom project briefs and requirements via /request-quote, routing straight into the agency Quote Form Inbox (/admin/leads) via SMTP notifications.",
      },
    ],
  },
  {
    id: "funnel-studio",
    title: "End-to-End Funnel Studio & Smart Scheduler",
    lead: "Responsive 400vh+ scroll-story landing funnels wired straight into Lead Contacts 360°, Deals, and Meeting Scheduling.",
    sections: [
      {
        heading: "Sticky Split Workspace & Real-Time Live Preview",
        body: "Browse and manage funnels in /admin/funnels or launch new builds in /admin/funnels/new. The sticky left builder/editor scrolls independently while the pinned live preview iframe transforms instantaneously on every template, palette, navbar, hero, or footer selection.",
      },
      {
        heading: "6 Lead Capture Templates & Custom or Built-In CRM Scheduler",
        body: "Pick from 6 conversion-ready intake templates (Quick Lead, Book a Call, Qualified Lead, Quote Request, Free Audit Request, and Webinar Signup). Connect any custom scheduler URL (Calendly, Cal.com, HubSpot, Google) with prefilled attendee info and a backup-time fallback, or leave the URL empty to automatically run the built-in CRM Scheduler collecting preferred slots, backup timing suggestions, timezone, format, and duration.",
      },
      {
        heading: "3 Trending Marketing Navbars, 3 Hero Layouts & 6 Color Themes",
        body: "Style every funnel with 3 responsive marketing navbars (Floating Capsule Pill, Announcement Ribbon + Authority Bar, Frosted Command Bar with desktop links and mobile hamburger drawer), 3 Hero layouts (Background Picture, 2-Aside Content + Pic, Content-Heavy Bento), 3 Footer architectures, 6 color themes, and up to 3 persistent Vercel Blob CDN visuals.",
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
        body: "Inside /portal/analytics, clients can switch between Ad Performance, Approvals (to Approve or Request Changes with notes on tasks in CLIENT_REVIEW), and Request Campaign Change tickets.",
      },
    ],
  },
  {
    id: "seo-and-outreach",
    title: "Instant-Queue SEO Audits & Email Outreach",
    lead: "Zero-wait background technical SEO crawls and rate-limited email sequences.",
    sections: [
      {
        heading: "Queue-First Asynchronous SEO Audits (/admin/seo)",
        body: "Submit any client domain and keep working immediately. Audits queue instantaneously in the background Worker Thread pool while status cards update live on screen, complete with slide-over issue breakdowns, CSV exports, and one-click sitemap.xml generation.",
      },
      {
        heading: "Tracked Email Outreach (/admin/outreach)",
        body: "Import contacts, compose multi-step sequences, and monitor delivery, open, click, and unsubscribe telemetry backed by SMTP and Svix-verified webhooks.",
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
