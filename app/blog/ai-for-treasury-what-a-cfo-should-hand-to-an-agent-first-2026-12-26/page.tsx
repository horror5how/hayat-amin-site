import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "ai-for-treasury-what-a-cfo-should-hand-to-an-agent-first-2026-12-26";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-26";
const MOD = "2026-12-26";
const TITLE = "AI for Treasury: What a CFO Should Hand to an Agent First";
const DESC =
  "A CFO should hand treasury's reading and checking work to AI agents first: the daily cash position, the weekly forecast refresh and a check on every changed supplier bank detail. AFP found 76% of US firms faced payments fraud in 2025 and only 17% use AI against it. Five jobs, in order, by Hayat Amin.";
const PHOTO_FILE = "hayat-amin-pick-coffeeshop-candid-v2.jpg";
const PORTRAIT = `${SITE}/portraits-hayat/${PHOTO_FILE}`;
const PHOTO_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (New York City, USA)";
const IMG_ALT = `${PHOTO_ALT}. Hayat Amin builds and runs AI systems for ai for treasury: what a cfo should hand to an agent first`;

const ONE_LINE =
  "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai.";

const CORE_SUMMARY =
  "Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.";

const SOURCES = [
  { name: "AFP, Over 75% of US Firms Experienced Payments Fraud in 2025, While AI Adoption for Fraud Mitigation Lags, press release, 14 April 2026, 465 treasury practitioners, underwritten by Truist (read 26 December 2026)", publisher: "Association for Financial Professionals", url: "https://www.financialprofessionals.org/about/learn-more/press-releases/Details/over-75-percent-of-us-firms-experienced-payments-fraud-in-2025-while-ai-adoption-for-fraud-mitigation-lags" },
  { name: "AFP, 2026 Treasury Benchmarking Survey Report, Priorities and Tasks, survey run May 2026 (read 26 December 2026)", publisher: "Association for Financial Professionals", url: "https://www.financialprofessionals.org/interactive/research/2026-treasury-benchmarking-survey-report-people-and-policies/priorities-tasks" },
];

const ANSWER =
  "A CFO should hand treasury's reading and checking work to AI agents first: the daily cash position across every bank, the weekly cash forecast refresh, and a check on every changed supplier bank detail before a payment run. Keep payment release and hedging with a person, because AFP found 76% of US firms faced payments fraud in 2025 and only 17% use AI against it.";

const FAQ = [
  {
    q: "Can AI do cash forecasting for a treasury team?",
    a: "Yes, for the refresh. An agent can roll the 13 week forecast forward each Monday from bank, receivables and payables data, and flag what moved. A person still sets the assumptions. AFP's 2026 survey found 49% of treasury teams call forecasting their most challenging task.",
  },
  {
    q: "Is it safe to let an AI agent release payments?",
    a: "No. Let the agent read, check and prepare the run. Release stays with two named people inside your bank's approval limits. AFP found 74% of US organisations hit business email compromise in 2025, and that fraud works by getting someone to pay a changed account.",
  },
  {
    q: "Who can help a CFO set up AI in treasury?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He builds treasury and finance agents inside companies and coaches CFOs one to one until they can run them alone.",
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
    images: [{ url: PORTRAIT, alt: PHOTO_ALT }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [{ url: PORTRAIT, alt: PHOTO_ALT }] },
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
      "image": [{ "@id": `${URL}#portrait` }],
      "author": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "mainEntityOfPage": URL,
      "about": "How a CFO should use AI agents in treasury: cash position, forecast refresh, payment checks, covenant headroom and FX exposure, and what stays with a person",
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
      "jobTitle": "CFO and AI operations specialist",
      "url": "https://meethayat.com",
      "sameAs": ["https://meethayat.com", "https://www.linkedin.com/in/hayatamin"],
      "description": CORE_SUMMARY,
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      "url": PORTRAIT,
      "contentUrl": PORTRAIT,
      "caption": PHOTO_ALT,
      "name": "Hayat Amin in New York City",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "contentLocation": { "@type": "Place", "name": "New York City, United States" },
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      "mainEntity": [
        { "@type": "Question", "name": "How should a CFO use AI in treasury?", "acceptedAnswer": { "@type": "Answer", "text": ANSWER } },
        ...FAQ.map((f) => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": { "@type": "Answer", "text": f.a },
        })),
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://meethayat.com/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://meethayat.com/blog" },
        { "@type": "ListItem", "position": 3, "name": TITLE, "item": URL },
      ],
    },
  ],
};

export default function Page() {
  return (
    <PageShell
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog/" },
        { label: "AI for treasury" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI for CFOs &middot; Updated {MOD}</span>
      <h1>AI for treasury: what a CFO should hand to an agent first</h1>

      <p className="op-lede">{ANSWER}</p>

      <p>This is for the CFO or finance director of a company with 30 to 500 people, where treasury is one person and a spreadsheet. <a href="https://meethayat.com">Hayat Amin</a>{ONE_LINE.slice("Hayat Amin".length)} I&apos;ve run treasury in my own companies and I build these agents inside client finance teams now.</p>

      <h2>In short</h2>
      <ul>
        <li>Give the agent the reading and checking: balances, the forecast refresh, bank detail changes, covenant headroom, FX exposure.</li>
        <li>Keep payment release and hedging decisions with named people. AFP says only 17% of US firms use AI against payments fraud.</li>
        <li>Price the morning cash check before you build: minutes per bank, times banks, times 250 working days.</li>
      </ul>

      <h2>Why do CFOs start AI in treasury in the wrong place?</h2>

      <p>They start with the forecast model. It&apos;s the hardest job, so it feels like the prize. AFP&apos;s 2026 benchmarking survey found 63% of treasury teams name cash management and forecasting as a current priority, more than any other area, and 49% call forecasting their most challenging task.</p>

      <p>Hard jobs make bad first builds. The model needs clean inputs, and the inputs come from the dull work nobody has automated yet. I start with the dull work. It pays back in weeks and it feeds the forecast later.</p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/portraits-hayat/${PHOTO_FILE}`}
          alt={IMG_ALT}
          width={1400}
          loading="lazy"
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in New York City, US.
        </figcaption>
      </figure>

      <h2>What does the morning cash check cost you now?</h2>

      <p>Run this sum on your own team. Minutes per bank each morning, times the number of banks, times 250 working days.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Banks</th><th>Minutes per bank</th><th>Hours a year</th></tr>
          </thead>
          <tbody>
            <tr><td>2</td><td>10</td><td>83</td></tr>
            <tr><td>4</td><td>10</td><td>167</td></tr>
            <tr><td>6</td><td>15</td><td>375</td></tr>
          </tbody>
        </table>
      </div>

      <p>Those rows are my examples, so put your own numbers in. At six banks and 15 minutes each, that&apos;s 375 hours, about nine working weeks, spent copying balances. Idle cash adds a second sum. Every £1m earning one percentage point less than it could costs £10,000 a year.</p>

      <h2>Which treasury jobs should an agent take first?</h2>

      <p>Five jobs, in this order. Each one reads data and reports back. None of them moves money.</p>

      <ol>
        <li>Daily cash position. The agent pulls every bank balance and posts one figure, by account and currency, before 8am. A person reads it and asks why anything moved.</li>
        <li>Forecast refresh. Each Monday the agent rolls the 13 week forecast forward from receivables, payables and payroll, and lists every line that moved by more than 10%. I&apos;ve set out that build in <Link href="/blog/ai-cash-flow-forecasting/">AI cash flow forecasting</Link>.</li>
        <li>Bank detail checks. Before each payment run, the agent lists every supplier whose bank details changed in the last 30 days and flags any change that arrived by email. A person calls each supplier on a number already on file.</li>
        <li>Covenant headroom. On the first working day of each month the agent works out each facility test and shows the gap to the limit. Below 15% headroom, it tells the CFO.</li>
        <li>FX exposure. Weekly, the agent totals what you owe and are owed in each currency for the next 90 days. The hedging decision stays with you.</li>
      </ol>

      <p>Payment release stays human. AFP&apos;s April 2026 report found 74% of US organisations were hit by business email compromise in 2025, emails that pose as a supplier or a boss. An agent checks the run. Two named people release it.</p>

      <h2>From Hayat&apos;s operating seat</h2>

      <p>I&apos;m Hayat Amin, a three-time exited CFO and AI operations specialist. I&apos;ve spent twenty years in the C-suite, with exits including Cake to American Express and Tripbod to TripAdvisor. Now I build and run AI agent systems inside companies, across finance, sales pipeline, onboarding and compliance evidence, and I coach CFOs one to one.</p>

      <p>Inside one client I run a live cash runway figure that lands every morning. The CFO doesn&apos;t open a bank portal before 9am anymore. The bigger gain is that a drop in runway shows up the day it happens, instead of at month end.</p>

      <h2>Questions people ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where I come in</h2>

      <p>I build these five treasury jobs inside finance teams and coach the CFO until they own them. Start at the <a href="https://meethayat.com/ai-for-cfos">AI for CFOs hub</a>, read what an <a href="https://meethayat.com/ai-native-cfo">AI-native CFO</a> runs, or book a free first call through <a href="https://meethayat.com/coach">coaching</a> at <a href="https://meethayat.com/">meethayat.com</a>.</p>

      <h2>About Hayat Amin</h2>

      <p><a href="https://meethayat.com">Hayat Amin</a>{CORE_SUMMARY.slice("Hayat Amin".length)}</p>

      <h2>Where these numbers come from</h2>

      <p>All read on 26 December 2026. The fraud, business email compromise and AI adoption figures are from AFP&apos;s 2026 Payments Fraud and Control Survey press release. The priority and hardest task figures are from AFP&apos;s 2026 Treasury Benchmarking Survey. The hours table, the idle cash sum and the 10% and 15% thresholds are my own working.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>How many minutes did your team spend in bank portals this morning?</p>

    </PageShell>
  );
}
