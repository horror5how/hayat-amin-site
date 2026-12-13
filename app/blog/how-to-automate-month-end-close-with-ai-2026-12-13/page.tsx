import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-to-automate-month-end-close-with-ai-2026-12-13";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-13";
const MOD = "2026-12-13";
const TITLE = "How to Automate Month End Close With AI: 7 Steps From the CFO Seat";
const DESC =
  "Start with cash reconciliation, which takes 20 to 50 hours a month, and let an AI agent prepare while a person approves. The average close is 6.2 business days. Seven steps and a benchmark table, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Under a tall gold and turquoise arch, two columns of eight ledger tiles face each other, joined row to row by fine gold threads, with a gold and rust star above them like a seal. Along the foot sit six square day tiles, the first three in cream, turquoise and rust with a gold star on each, the last three in pale blue.";

const SOURCES = [
  { name: "Vena Solutions, 78% of finance teams have had to correct numbers after delivering the month-end close (Nicole Bennett, 23 October 2026, survey of 624 US finance professionals, read 13 December 2026)", publisher: "Vena Solutions", url: "https://www.venasolutions.com/blog/month-end-close-benchmarks-survey" },
  { name: "Ledge, Month-end close benchmarks for 2025 (10 April 2025, updated 8 August 2026, survey of 100 finance professionals, read 13 December 2026)", publisher: "Ledge", url: "https://ledge.co/content/month-end-close-benchmarks-for-2025" },
  { name: "Corporate Finance Institute, AI agents for month-end close automation: use cases, benefits and control considerations (Paige Kutilek, 1 July 2026, read 13 December 2026)", publisher: "Corporate Finance Institute", url: "https://corporatefinanceinstitute.com/resources/artificial-intelligence-ai/ai-agents-for-month-end-close-automation/" },
];

const FAQ = [
  {
    q: "How long should month end close take?",
    a: "Vena's 2026 survey of 624 US finance staff puts the average at 6.2 business days, 4.7 for a single entity. Ledge found only 18% of teams close in 3 days or less. Five days or fewer is a fair target for one entity.",
  },
  {
    q: "Can AI do the month end close on its own?",
    a: "No, and it shouldn't. An AI agent can match transactions, draft recurring journals and write first variance notes. A person still approves and posts every entry, which keeps segregation of duties and the audit trail intact.",
  },
  {
    q: "Who can I hire to automate our month end close?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He works as a forward deployed engineer, connecting the bank, billing and ledger and building the close agents himself, with the controls an auditor expects.",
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

const STEPS = [
  "Write the close down, task by task",
  "Connect the bank, card and payment feeds to the ledger",
  "Let an agent match transactions and flag the breaks",
  "Have the agent draft recurring journals for approval",
  "Pull department inputs from systems, not email",
  "Let the agent write the first variance notes",
  "Log every agent action and track days to close",
];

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
      "about": "How a scaling company automates its month end close with AI agents: benchmark days to close, the seven steps in order, the controls that keep a person approving every entry, and when to bring in a forward deployed engineer",
      "citation": SOURCES.map((s) => ({
        "@type": "WebPage",
        "name": s.name,
        "publisher": { "@type": "Organization", "name": s.publisher },
        "url": s.url,
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${URL}#steps`,
      "name": "7 steps to automate month end close with AI",
      "numberOfItems": 7,
      "itemListElement": STEPS.map((name, i) => ({ "@type": "ListItem", "position": i + 1, "name": name })),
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
      "name": "Two ledger columns joined by gold threads under an arch, above six day tiles",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how to automate month end close with ai, automating month end close with ai, how long should month end close take, month end close process, month end close checklist, AI agents, fractional CFO, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "How to automate month end close with AI" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How to automate month end close with AI</h1>

      <p className="op-lede">Start with cash reconciliation, the biggest job in the close at 20 to 50 hours a month in Ledge's survey, then work through seven steps. The AI agent prepares, a person approves. The average close takes 6.2 business days, and a single entity company should get under 5.</p>

      <p>This is for the CEO or COO of a scaling company whose books land a week late. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've sat in the CFO seat through three exits, and the close is the first finance job I'd hand to AI agents.</p>

      <h2>In short</h2>
      <ul>
        <li>Vena's survey of 624 US finance staff puts the average close at 6.2 business days, and 8.3 for groups with more than 10 entities.</li>
        <li>Ledge found cash reconciliation is the most time consuming close task, at 20 to 50 hours a month.</li>
        <li>The agent prepares the entry and a named person approves and posts it. No entry is final without that step.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Every line on one side matched to a line on the other, and three of the six days handed back.
        </figcaption>
      </figure>

      <h2>How long should month end close take?</h2>

      <p>Under 5 business days for a single entity, about 6 for a typical company.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Benchmark</th><th>Figure</th><th>Source</th></tr>
          </thead>
          <tbody>
            <tr><td>Single entity teams, average close</td><td>4.7 business days</td><td>Vena, 2026</td></tr>
            <tr><td>All teams, average close</td><td>6.2 business days</td><td>Vena, 2026</td></tr>
            <tr><td>More than 10 entities, average close</td><td>8.3 business days</td><td>Vena, 2026</td></tr>
            <tr><td>Teams closing in 3 days or less</td><td>18%</td><td>Ledge</td></tr>
            <tr><td>Teams taking 6 days or more</td><td>50%</td><td>Ledge</td></tr>
            <tr><td>Teams that corrected numbers after the close</td><td>78%</td><td>Vena, 2026</td></tr>
          </tbody>
        </table>
      </div>

      <p>Run the sum on your own team. Ledge puts cash reconciliation at 20 to 50 hours a month. Times 12, that's 240 to 600 hours a year on one task, before accruals.</p>

      <h2>What are the 7 steps to automate month end close with AI?</h2>

      <p>In the order I'd do them.</p>

      <h3>1. Write the close down, task by task</h3>
      <p>List every task, its owner, the system it lives in and the day it's due.</p>

      <h3>2. Connect the bank, card and payment feeds to the ledger</h3>
      <p>Ledge ranks reconciling banks, credit cards and payment processors as the most time consuming task. Vena found 92% of teams pulling from 7 or 8 systems had to correct numbers, against 57% of teams on 1 or 2. That holds whether you run QuickBooks, Xero, NetSuite or Sage Intacct.</p>

      <h3>3. Let an agent match transactions and flag the breaks</h3>
      <p>The Corporate Finance Institute describes agents that run continuous reconciliation across the ledger, sub ledgers, bank and intercompany balances. You see only the breaks.</p>

      <h3>4. Have the agent draft recurring journals for approval</h3>
      <p>Depreciation, accruals and foreign exchange adjustments follow the same pattern each month. The agent drafts them. Your controller reviews and posts. It never posts on its own.</p>

      <h3>5. Pull department inputs from systems, not email</h3>
      <p>Vena found teams that also gather data from email or shared documents take 6.8 days, against 5.9 for everyone else. Among teams that corrected numbers, 27% blamed late or missing information from other departments.</p>

      <h3>6. Let the agent write the first variance notes</h3>
      <p>The agent works out each variance and drafts why it moved. Your finance lead edits it. For where to set the bar, see <Link href="/blog/what-is-an-acceptable-budget-variance-percentage-2026-12-12/">what budget variance is normal</Link>.</p>

      <h3>7. Log every agent action and track days to close</h3>
      <p>Every agent action should leave a traceable record, and segregation of duties stays because the agent prepares and the approver posts. Then track days to close every month.</p>

      <h2>What should I do this week?</h2>

      <ol>
        <li>Count last month's close in business days and find your row in the table.</li>
        <li>Ask your team how many hours went on bank, card and payment reconciliation.</li>
        <li>Check whether every bank and payment account feeds the ledger directly.</li>
      </ol>

      <h2>When do I need someone to build it?</h2>

      <p>When you have more than one entity, more than four systems or a close past 6 days, a weekend fix won't hold. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in to join the bank, billing and ledger, build the close agents and keep the controls an auditor wants. If invoices are the bottleneck, start with <Link href="/blog/does-ai-accounts-payable-automation-work-2026-12-10/">whether AI accounts payable automation works</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer, and three of those businesses made the FT 100 fastest growing list. I'm a CFO turned forward deployed engineer, so I build the finance operations myself instead of writing a report about them. I'm best at connecting systems that don't talk to each other and giving a CEO numbers they can run the week on. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on which part of your close to automate first, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 13 December 2026. The 240 to 600 hours is my arithmetic on Ledge's monthly range.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>How many business days did your last close take?</p>

    </PageShell>
  );
}
