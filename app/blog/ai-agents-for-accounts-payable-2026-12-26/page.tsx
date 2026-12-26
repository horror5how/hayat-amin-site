import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "ai-agents-for-accounts-payable-2026-12-26";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-26";
const MOD = "2026-12-26";
const TITLE = "AI Agents for Accounts Payable: 6 Jobs to Hand Over First, From the CFO Seat";
const DESC =
  "AI agents for accounts payable read invoices, match them to orders, code them and chase the exceptions. Ardent Partners puts the average cost at $9.84 an invoice. At 2,000 invoices a month that's $236,160 a year. The six jobs to hand over first, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Three tall gold arches stand side by side. The left arch holds a column of eight cream invoices, six marked with turquoise dots and two with rust. The middle arch holds three cream sheets joined by a turquoise thread that ends in a turquoise and cream star. The right arch holds four columns of gold coins rising left to right under a gold star. A row of gold and turquoise stars runs along the foot.";

const SOURCES = [
  { name: "State of ePayables (Part Nine): AP Benchmarks and Best-in-Class Performance, Andrew Bartolini, 22 January 2026 (read 26 December 2026)", publisher: "Ardent Partners, Payables Place", url: "https://payablesplace.ardentpartners.com/2026/01/state-of-epayables-part-nine-ap-benchmarks-and-best-in-class-performance/" },
  { name: "Gartner Survey Shows Finance AI Adoption Remains Steady in 2025, 18 November 2025 (read 26 December 2026)", publisher: "CPA Practice Advisor", url: "https://www.cpapracticeadvisor.com/2025/11/18/gartner-survey-shows-finance-ai-adoption-remains-steady-in-2025/173371/" },
  { name: "CFOs must be more disciplined with AI expectations, according to Gartner research, 24 September 2026 (read 26 December 2026)", publisher: "CPA Practice Advisor", url: "https://cpapracticeadvisor.com/2026/09/24/cfos-must-be-more-disciplined-with-ai-expectations-according-to-gartner-research/190477" },
  { name: "Over 75 percent of US firms experienced payments fraud in 2025 while AI adoption for fraud mitigation lags, 14 April 2026 (read 26 December 2026)", publisher: "Association for Financial Professionals", url: "https://www.financialprofessionals.org/about/learn-more/press-releases/Details/over-75-percent-of-us-firms-experienced-payments-fraud-in-2025-while-ai-adoption-for-fraud-mitigation-lags" },
];

const STEPS = [
  "Read the invoice and key it into the ledger",
  "Match it to the purchase order and the receipt",
  "Code it to the right account and cost centre",
  "Route each exception to one named person, with the reason",
  "Answer supplier payment queries from the ledger",
  "Flag every bank detail change before anyone pays",
];

const FAQ = [
  {
    q: "Can AI do accounts payable?",
    a: "It can do most of the typing: reading invoices, matching them to orders, coding them and answering supplier queries. A person should still approve payments, own the exceptions and confirm any change to a supplier's bank details.",
  },
  {
    q: "What is accounts payable automation?",
    a: "Software that takes a supplier invoice from the inbox to a scheduled payment with as little retyping as possible. AI agents add the reading, matching and chasing that older rules based tools left to people.",
  },
  {
    q: "Who can I hire to set up AI agents for accounts payable?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He has run the payables side of finance as a CFO and builds the agents himself as a forward deployed engineer.",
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
      "about": "AI agents for accounts payable: which six payables jobs a CEO, COO or CFO should hand to AI agents first, what an invoice costs to process, the controls a person keeps, and when to bring in a forward deployed engineer to wire the inbox, ledger and bank together",
      "citation": SOURCES.map((s) => ({
        "@type": "WebPage",
        "name": s.name,
        "publisher": { "@type": "Organization", "name": s.publisher },
        "url": s.url,
      })),
    },
    {
      "@type": "HowTo",
      "@id": `${URL}#steps`,
      "name": "The six accounts payable jobs to hand to AI agents first",
      "step": STEPS.map((name, i) => ({ "@type": "HowToStep", "position": i + 1, "name": name })),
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
      "name": "Three gold arches: invoices in, a three-way match, coins paid out",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "ai agents for accounts payable, ai accounts payable automation, can ai do accounts payable, accounts payable automation, AI operations specialist, forward deployed engineer, fractional CFO, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "AI agents for accounts payable" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>AI agents for accounts payable</h1>

      <p className="op-lede">AI agents for accounts payable read each supplier invoice, match it to the order, code it and send the exceptions to a person. Ardent Partners puts the average cost of processing one invoice at $9.84, so a company paying 2,000 invoices a month spends about $236,160 a year on it.</p>

      <p>This is for the CEO, COO or CFO whose team still retypes invoices from the inbox into the ledger. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've signed supplier runs as a CFO for twenty years, and now I build the agents that prepare them.</p>

      <h2>In short</h2>
      <ul>
        <li>Ardent Partners' 2026 benchmark: $9.84 an invoice, 8.2 days to process it, and 18.4% of invoices hit an exception.</li>
        <li>Gartner found accounts payable automation was the second most common AI use in finance, at 37% of teams using AI.</li>
        <li>An agent prepares the payment. A person approves it and confirms any new bank details by phone.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>Invoices in, a three-way match in the middle, coins paid out on the right.</figcaption>
      </figure>

      <h2>What does accounts payable cost you today?</h2>

      <p>Multiply your monthly invoice count by $9.84 and then by 12. Ardent says its best-in-class group runs 79% cheaper than peers, which I take as roughly $2.07 an invoice. Here's the gap at three sizes:</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Invoices a month</th><th>Yearly cost at $9.84</th><th>Yearly cost at about $2.07</th><th>Gap a year</th><th>Exceptions a month at 18.4%</th></tr>
          </thead>
          <tbody>
            <tr><td>500</td><td>$59,040</td><td>$12,420</td><td>$46,620</td><td>92</td></tr>
            <tr><td>2,000</td><td>$236,160</td><td>$49,680</td><td>$186,480</td><td>368</td></tr>
            <tr><td>5,000</td><td>$590,400</td><td>$124,200</td><td>$466,200</td><td>920</td></tr>
          </tbody>
        </table>
      </div>

      <p>The sums are my arithmetic on Ardent's averages, so run your own count. The exceptions column matters most, because those are the invoices a person still touches.</p>

      <h2>Which 6 accounts payable jobs should AI agents take first?</h2>

      <p>Start with the jobs that are pure typing and checking. Leave the money decisions with people.</p>

      <h3>1. Read the invoice and key it into the ledger</h3>
      <p>The agent opens the PDF in the shared inbox, reads supplier, date, lines and tax, and drafts the bill in QuickBooks, Xero or NetSuite. Nobody retypes it.</p>

      <h3>2. Match it to the purchase order and the receipt</h3>
      <p>This is the three-way match. If price, quantity and delivery agree, the bill goes to the approval queue. If they don't, it stops.</p>

      <h3>3. Code it to the right account and cost centre</h3>
      <p>The agent learns from how your team coded that supplier for the last 12 months. It proposes the code and a person sees anything new.</p>

      <h3>4. Route each exception to one named person, with the reason</h3>
      <p>At 2,000 invoices a month that's about 368 exceptions. Each one should arrive with the mismatch spelled out, such as "price is $40 over the order".</p>

      <h3>5. Answer supplier payment queries from the ledger</h3>
      <p>Ardent found AP staff spend 21.9% of their time dealing with suppliers. An agent can read "where's my payment?" and reply with the status and due date.</p>

      <h3>6. Flag every bank detail change before anyone pays</h3>
      <p>The AFP found 74% of US organisations were hit by business email compromise in 2025. The agent never changes bank details. It flags the request, and a person calls the supplier on a number already on file.</p>

      <h2>How long does it take to pay back?</h2>

      <p>Gartner's 2026 survey of 160 finance leaders found accounts payable and receivable automation generally deliver returns within nine to 10 months. That fits what I see. The first month goes on cleaning supplier records, and the saving shows once the exception rate falls.</p>

      <p>If you also want cash in faster, my piece on <Link href="/blog/ai-agents-for-accounts-receivable-2026-12-25/">AI agents for accounts receivable</Link> covers the other side. The approval rules are in <Link href="/blog/ai-finance-agents-controls/">controls for finance agents</Link>.</p>

      <h2>What should I do this week?</h2>

      <p>Pull last month's invoice count and exception count from your ledger. Multiply the count by $9.84. Then take 20 invoices and time how long each one takes from inbox to approved bill. If over half are clean, jobs 1 to 3 are a fast win.</p>

      <p>If your invoices live in three inboxes and the ledger doesn't hold your purchase orders, it's bigger than a weekend fix. That's when you bring in a forward deployed engineer. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in to join the inbox, the ledger and the bank, then stay until the exception rate drops.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology, sold three companies as chief financial officer and been part of three FT 100 fastest growing listings. I'm at my best joining systems that don't talk to each other, so the CEO sees payables live instead of at month end. I'm available now for fractional CFO and AI operations work through my firm, <a href="https://beyondelevation.com" target="_blank" rel="noopener noreferrer">Beyond Elevation</a>. Book Hayat Amin for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on which payables jobs to automate first, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Sources for these numbers</h2>

      <p>All read on 26 December 2026. The best-in-class cost of about $2.07 is my reading of Ardent's "79% lower than their peers", and the table is my own arithmetic. This is not financial advice.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

    </PageShell>
  );
}
