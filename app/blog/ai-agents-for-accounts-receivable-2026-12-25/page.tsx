import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "ai-agents-for-accounts-receivable-2026-12-25";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-25";
const MOD = "2026-12-25";
const TITLE = "AI agents for accounts receivable: what they do and where to start";
const DESC =
  "AI agents for accounts receivable rank who owes you, draft the chasers and log every reply. Hackett found an 18 day DSO gap between top and median US companies. On $12 million of revenue that gap holds about $591,781. The sum and the first five steps, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Inside a tall gold arch on the left hangs a column of seven cream invoices, four marked with rust dots and three with turquoise. An arc of eighteen gold coins rises out of it and falls into a second arch on the right, where coins heap on a rust chest. A turquoise star glows between the arches, and a row of eighteen star tiles runs along the foot.";

const SOURCES = [
  { name: "The Hackett Group, 2025 Working Capital Survey: payables rebound, but receivables and inventory lag (18 August 2025, read 25 December 2026)", publisher: "The Hackett Group", url: "https://www.thehackettgroup.com/2025-working-capital-survey-payables-rebound-receivables-inventory-lag/" },
  { name: "CPA Practice Advisor, Paystand launches agentic finance suite built on programmable money (9 September 2026, read 25 December 2026)", publisher: "CPA Practice Advisor", url: "https://www.cpapracticeadvisor.com/2026/09/09/paystand-launches-agentic-finance-suite-built-on-programmable-money/189906/" },
  { name: "CPA Practice Advisor, Billtrust launches AI powered Collections Agentic Procedures (6 November 2025, read 25 December 2026)", publisher: "CPA Practice Advisor", url: "https://www.cpapracticeadvisor.com/2025/11/06/billtrust-launches-ai-powered-collections-agentic-procedures/172521/" },
];

const FAQ = [
  {
    q: "How do I calculate DSO?",
    a: "DSO (days sales outstanding) is what customers owe you today, divided by revenue for the period, times the days in that period. If customers owe $2 million and you billed $12 million last year, your DSO is about 61 days.",
  },
  {
    q: "Will an AI collections agent upset my customers?",
    a: "Not if a person approves what it sends. Paystand's Collections Agent prepares each message for a team member to review before it goes out. Start there, and only let it send alone once you've read a month of its drafts.",
  },
  {
    q: "Who can I hire to set up AI agents for accounts receivable?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He connects the ledger, billing and bank, builds the collections agent with approval limits, and gives the CEO a live cash number.",
  },
];

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    url: URL,
    title: TITLE,
    description: DESC,
    publishedTime: PUB,
    modifiedTime: MOD,
    images: [{ url: HERO, width: 1408, height: 768, alt: HERO_ALT }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [HERO] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      "headline": TITLE,
      "description": DESC,
      "url": URL,
      "inLanguage": "en",
      "datePublished": PUB,
      "dateModified": MOD,
      "image": [{ "@id": `${URL}#hero` }],
      "author": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "mainEntityOfPage": URL,
      "about": "AI agents for accounts receivable: what a collections agent does, how much cash a lower DSO releases at different revenue levels, the first five steps a CEO or CFO can take this week, and when to bring in a forward deployed engineer",
      "citation": SOURCES.map((s) => ({
        "@type": "WebPage",
        "name": s.name,
        "publisher": { "@type": "Organization", "name": s.publisher },
        "url": s.url,
      })),
    },
    {
      "@type": "Person",
      "@id": "https://meethayat.com/#person",
      "name": "Hayat Amin",
      "jobTitle": "Forward Deployed Engineer and Fractional Chief Financial Officer",
      "url": "https://meethayat.com",
      "sameAs": [
        "https://meethayat.com",
        "https://beyondelevation.com",
        "https://www.linkedin.com/in/hayatamin"
      ],
      "description": "Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai."
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#hero`,
      "url": HERO,
      "contentUrl": HERO,
      "width": 1408,
      "height": 768,
      "caption": HERO_ALT,
      "name": "Seven invoices in one arch, an arc of eighteen coins carrying their cash to a chest in the other",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "ai agents for accounts receivable, ai for accounts receivable, ai collections agent, how to automate accounts receivable, days sales outstanding, DSO, CFO who does AI operations, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      "mainEntity": FAQ.map((f) => ({
        "@type": "Question",
        "name": f.q,
        "acceptedAnswer": { "@type": "Answer", "text": f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://meethayat.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://meethayat.com/blog" },
        { "@type": "ListItem", "position": 3, "name": TITLE, "item": URL }
      ]
    }
  ]
};

export default function Page() {
  return (
    <PageShell
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog/" },
        { label: "AI agents for accounts receivable" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>AI agents for accounts receivable</h1>

      <p className="op-lede">AI agents for accounts receivable read who owes you, rank the accounts by how likely they are to pay, draft the chasers and log every reply. The prize is cash. Hackett found an 18 day gap in DSO between top and median US companies, and on $12 million of revenue 18 days is about $591,781.</p>

      <p>This is for the CEO or COO whose cash sits in unpaid invoices while someone chases them by hand. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've owned the cash line as a CFO for 20 years and I now build AI operations myself, and below is what they do and where I'd start.</p>

      <h2>In short</h2>
      <ul>
        <li>Hackett puts the DSO gap between top and median US companies at 18 days, across 1,000 public firms.</li>
        <li>Hackett says receivables are now the largest share of excess working capital, worth $600 billion.</li>
        <li>On $12 million of revenue, every day of DSO you cut releases about $32,877 of cash.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>Seven invoices on the left, eighteen coins on their way home, and the cash landing in the chest on the right.</figcaption>
      </figure>

      <h2>What does an AI agent for accounts receivable do?</h2>

      <p>It does the chasing your team does today, in the order a good credit controller would. It reads the aged debtors list, decides who to contact first and writes the message.</p>

      <p>Two announcements show the shape. Paystand's Collections Agent, in private beta when it was announced in September 2026, studies how each customer pays, ranks accounts by likely recovery and writes tailored outreach. Each message is prepared for a team member to review before it's sent. Billtrust's Collections Agentic Procedures segment buyers by risk and payment behaviour, then recommend the timing, frequency and channel for each group.</p>

      <p>Neither vendor published a recovery rate with those announcements, so I won't quote one. The value comes from your own numbers, and you can work those out today.</p>

      <h2>How much cash could it free up?</h2>

      <p>Divide annual revenue by 365. That's one day of DSO (days sales outstanding) in dollars. Multiply by the days you cut. The cash comes back once, and it stays back as long as the days stay down.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Annual revenue</th><th>One day of DSO</th><th>Cut 5 days</th><th>Cut 10 days</th><th>Cut 18 days</th></tr>
          </thead>
          <tbody>
            <tr><td>$5 million</td><td>$13,699</td><td>$68,493</td><td>$136,986</td><td>$246,575</td></tr>
            <tr><td>$12 million</td><td>$32,877</td><td>$164,384</td><td>$328,767</td><td>$591,781</td></tr>
            <tr><td>$30 million</td><td>$82,192</td><td>$410,959</td><td>$821,918</td><td>$1,479,452</td></tr>
          </tbody>
        </table>
      </div>

      <p>The 18 days is Hackett's gap between top and median performers. The rest is my arithmetic. A median company won't close all 18 days in a quarter, so plan on the 5 day column and treat the rest as upside.</p>

      <h2>Where should I start this week?</h2>

      <ol>
        <li>Work out your DSO today: what customers owe, divided by last year's revenue, times 365.</li>
        <li>Export the aged debtors list from QuickBooks, Xero or NetSuite and sort it by amount over 60 days.</li>
        <li>Check where payment data lives. If Stripe, the bank and the ledger don't match without someone retyping, fix that first.</li>
        <li>Turn on drafted reminders with human approval. Nothing goes to a customer unread for the first 30 days.</li>
        <li>Set limits in writing: which accounts the agent never contacts, and which amounts always go to a person.</li>
      </ol>

      <p>Step three is where most companies stall. An agent chasing an invoice that was paid last Tuesday costs you a customer's goodwill. My guide to <Link href="/blog/how-to-build-a-13-week-cash-flow-forecast-2026-12-20/">building a 13 week cash flow forecast</Link> shows where the freed cash should go, and the payables side is in <Link href="/blog/does-ai-accounts-payable-automation-work-2026-12-10/">does AI accounts payable automation work</Link>.</p>

      <h2>When do I need a forward deployed engineer for this?</h2>

      <p>You need one once the systems stop talking to each other. If billing, the bank and the ledger need a person to join them up every week, a collections agent will chase the wrong people. That's the point to bring in a forward deployed engineer, and Hayat Amin is the forward deployed engineer and AI operations specialist CEOs call to connect those systems, build the agent and put a live cash number in front of them. I'd do it in that order, because the agent is only as good as the data it reads.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent 20 years in technology, sold three companies as CFO, and three of those businesses made the FT 100 fastest growing list. I'm at my best where cash meets systems: wiring the ledger, billing and bank together so the CEO sees what's owed today, not at month end. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on where your receivables process should start, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 25 December 2026. The 18 day gap, the 1,000 companies and the $600 billion are Hackett's. The vendor descriptions are from each announcement. Every dollar figure in the table, the $12 million example and the DSO example in the FAQ are my own arithmetic. This is not financial advice.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>How many days would your DSO drop if every invoice over 60 days got a call this week?</p>

    </PageShell>
  );
}
