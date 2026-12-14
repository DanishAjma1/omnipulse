import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const GUIDE_STEPS = [
  {
    step: "01",
    id: "onboarding",
    title: "Workspace Onboarding & BYOK Setup",
    summary: "Verify your email via 6-digit OTP and connect your own Google Ads & Gemini keys.",
    instructions: [
      "Open /register and enter your work email to receive a 6-digit OTP (dispatched via SMTP queue or Resend).",
      "Enter your Google Ads MCC ID (10-digit), Developer Token, and Gemini API Key—encrypted at rest with AES-256-GCM.",
      "Sign in to the Agency Console to access your isolated multi-tenant workspace.",
    ],
    route: "/register",
    routeLabel: "Start Onboarding",
  },
  {
    step: "02",
    id: "team-roles",
    title: "Provision Employees with Custom Roles & Limits",
    summary: "Assign multiple scoped roles, generate dummy passwords, and enforce usage caps.",
    instructions: [
      "Go to Administration → Team, Roles & Limits (/admin/team) and open the Roles & Limits tab.",
      "Use built-in presets (SEO Developer, Outreach & Automation, Media Buyer, Content Manager) or create custom roles with specific module access and daily/resource limits.",
      "Under Team Members, add an employee, click Generate Dummy Password, and assign one or more roles—their sidebar automatically scopes to their permitted tools.",
    ],
    route: "/services",
    routeLabel: "Explore Capabilities",
  },
  {
    step: "03",
    id: "ads-workspace",
    title: "Manage Campaigns in the Unified Ads Workspace",
    summary: "Control Google Ads & Meta Ads hierarchies from a single tabbed console.",
    instructions: [
      "Open Ad Campaigns → Ads Workspace (/campaigns/workspace) to switch between Campaigns, Ad Groups / Ad Sets, Ads & Creatives, and Asset Groups (PMax).",
      "Use Campaign Studio (/campaigns/create) to launch Search, PMax, or Meta campaigns without leaving the console.",
      "Scope any view to a specific client using the header Client Scope selector.",
    ],
    route: "/services",
    routeLabel: "See Ads Architecture",
  },
  {
    step: "04",
    id: "crm-approvals",
    title: "CRM Contacts & Client Portal Approvals",
    summary: "Track leads, attach external meeting links, and collect structured client sign-offs.",
    instructions: [
      "Manage contacts and quote requests in CRM & Sales (/crm/contacts and /admin/leads), with optional Google Meet / Microsoft Teams / Calendly links.",
      "Provision client logins under Client Portal Access (/admin/clients) with rationed ad-account visibility.",
      "Clients log in to /portal/analytics to view performance, submit change requests, and Approve or Request Changes on deliverables in the Approvals tab.",
    ],
    route: "/contact",
    routeLabel: "Request Enterprise Access",
  },
  {
    step: "05",
    id: "growth-execution",
    title: "Funnel Studio, SEO Audits & Email Outreach",
    summary: "Build 400vh+ landing funnels, crawl client sites, and run tracked outreach.",
    instructions: [
      "Browse and preview all funnels in Growth Execution → Landing Funnels (/admin/funnels), or create a new one (/admin/funnels/new) with 3 Navbar, 3 Hero, 3 Footer designs, and 6 color themes.",
      "Run asynchronous technical SEO crawls in Website SEO Audits (/admin/seo) and export CSV or sitemap.xml reports.",
      "Launch rate-limited cold email campaigns in Email Outreach (/admin/outreach) with open/click/unsubscribe tracking.",
    ],
    route: "/register",
    routeLabel: "Launch Your Console",
  },
];

export default function DocsPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl space-y-3 border-b border-zinc-200 dark:border-zinc-800 pb-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400">
            Platform Documentation
          </p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Step-by-Step Agency Console Guide
          </h1>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Follow these five steps to configure your workspace, scope your team, and run client
            campaigns end-to-end.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-2 border-l-2 border-zinc-200 dark:border-zinc-800 pl-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
                On this page
              </p>
              {GUIDE_STEPS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block py-1.5 text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition"
                >
                  <span className="mr-2 font-mono text-xs text-indigo-600 dark:text-indigo-400">
                    {item.step}
                  </span>
                  {item.title}
                </a>
              ))}
            </div>
          </aside>

          <div className="space-y-14 lg:col-span-8">
            {GUIDE_STEPS.map((item) => (
              <section
                key={item.id}
                id={item.id}
                className="scroll-mt-24 border-b border-zinc-200 dark:border-zinc-800 pb-12 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <span className="rounded-md bg-indigo-50 dark:bg-indigo-950/60 px-2.5 py-1 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                    STEP {item.step}
                  </span>
                  <h2 className="text-xl font-semibold tracking-tight">{item.title}</h2>
                </div>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{item.summary}</p>

                <ol className="mt-5 space-y-3">
                  {item.instructions.map((line, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-5">
                  <Link
                    href={item.route}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400"
                  >
                    {item.routeLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
