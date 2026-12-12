import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "what-is-an-acceptable-budget-variance-percentage-2026-12-12";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-12";
const MOD = "2026-12-12";
const TITLE = "What Is an Acceptable Budget Variance Percentage? How Much Budget vs Actual Variance Is Normal";
const DESC =
  "Most companies set 5% to 10% per line item as acceptable, with a dollar floor. On revenue, 52% of finance teams miss by more than 6% and 11% by more than 10%. The bands, a worked sum and the fix, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Under a tall gold and turquoise arch stand twelve gold columns, each topped by a thin cream line marking its plan inside a turquoise band. Ten columns finish inside their band. Two, painted rust, break out of it, one rising too high and one falling short.";

const SOURCES = [
  { name: "Numeric, Budget Variance: How FP&A Teams Build a Tighter Reporting Workflow, Nigel Sapp (3 June 2026, updated 15 October 2026, read 12 December 2026)", publisher: "Numeric", url: "https://numeric.io/blog/budget-variance" },
  { name: "Vena Solutions, FP&A statistics, Nicole Bennett, drawing on the 2026 FP&A Impact Report of 431 finance professionals (20 November 2026, read 12 December 2026)", publisher: "Vena Solutions", url: "https://www.venasolutions.com/blog/fpa-statistics" },
  { name: "Association for Financial Professionals, Your forecast does not have a score. It should, Jason Brisbane, citing the 2026 AFP FP&A Benchmarking Survey (28 April 2026, read 12 December 2026)", publisher: "Association for Financial Professionals", url: "https://www.financialprofessionals.org/training-resources/resources/articles/Details/your-forecast-does-not-have-a-score-it-should" },
];

const FAQ = [
  {
    q: "How do you calculate budget vs actual variance percentage?",
    a: "Subtract the budget from the actual, divide by the budget and multiply by 100. Budget $40,000 and spend $46,000, and the variance is $6,000, or 15% over.",
  },
  {
    q: "What is a budget variance report?",
    a: "A table that sets each line's budget beside its actual, with the gap in dollars and in percent, and a short written reason for every line that breaks your threshold.",
  },
  {
    q: "Who can set up budget vs actual reporting for my company?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He sets the variance thresholds from the CFO seat and builds the live feed from your ledger, so the gaps show in the month, not after it.",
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
      "about": "How much budget vs actual variance is normal for a growing company: the 5% to 10% line item threshold with a dollar floor, where revenue misses of 6% and 10% sit against 431 finance teams, a worked variance sum, and how to see variance during the month instead of after it",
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
      "name": "Twelve gold columns under a tiled arch, two rust columns breaking out of their tolerance band",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "acceptable budget variance percentage, budget vs actual variance, budget variance threshold, variance analysis, fractional CFO, AI operations specialist, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "Acceptable budget variance" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>What is an acceptable budget variance percentage?</h1>

      <p className="op-lede">Most companies set 5% to 10% per line item, paired with a dollar floor so small lines don't trigger a review. On revenue, under 6% puts you in the better half: Vena's 2026 survey of 431 finance professionals found 52% miss by more than 6%, and 11% by more than 10%.</p>

      <p>This is for the CEO of a growing company who gets a budget vs actual pack every month and wonders which gaps matter. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've signed off these packs through three exits, and I read every figure below at its source this morning.</p>

      <h2>In short</h2>
      <ul>
        <li>The common line item threshold is 5% to 10%, plus a fixed dollar floor.</li>
        <li>On revenue, a miss over 6% is typical. A miss over 10% puts you in the worst 11%.</li>
        <li>Only 14% of finance teams formally track forecast accuracy, per the 2026 AFP FP&amp;A Benchmarking Survey.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Ten columns inside their band, two breaking out of it.
        </figcaption>
      </figure>

      <h2>How much revenue variance is normal?</h2>

      <p>Anything under 6% is better than most. Here's where a revenue miss puts you against Vena's 431 finance professionals.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Revenue miss vs budget</th><th>Share of finance teams</th><th>My next step</th></tr>
          </thead>
          <tbody>
            <tr><td>6% or less</td><td>48%</td><td>Note it. Check the drivers held.</td></tr>
            <tr><td>Over 6%, up to 10%</td><td>41%</td><td>Explain it in writing. Re-forecast the quarter.</td></tr>
            <tr><td>Over 10%</td><td>11%</td><td>Take it to the board with a new plan.</td></tr>
          </tbody>
        </table>
      </div>

      <p>The 48% and 41% are my arithmetic from Vena's 52% and 11%.</p>

      <h2>What variance threshold should I set for each cost line?</h2>

      <p>Pick a percent and a dollar amount, and use both. Numeric says most organisations set 5% to 10% per line item, paired with a fixed dollar floor. A percent alone misses a big line that's slightly over, and flags a tiny line that's wildly over.</p>

      <p>Here's the rule I'd give a company billing about $1.2 million a month. Explain any line that's over 7% and over $10,000. Explain any line over $25,000, whatever the percent. Three lines from one month:</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Line</th><th>Budget</th><th>Actual</th><th>Variance</th><th>Explain it?</th></tr>
          </thead>
          <tbody>
            <tr><td>Payroll</td><td>$480,000</td><td>$510,000</td><td>$30,000 (6.3%)</td><td>Yes, over $25,000</td></tr>
            <tr><td>Paid ads</td><td>$150,000</td><td>$165,000</td><td>$15,000 (10%)</td><td>Yes, over 7% and $10,000</td></tr>
            <tr><td>Software</td><td>$40,000</td><td>$46,000</td><td>$6,000 (15%)</td><td>No, under the floor</td></tr>
          </tbody>
        </table>
      </div>

      <p>The thresholds and the sums are mine. Payroll is the biggest overspend that month, and a 7% rule alone would have let it through.</p>

      <h2>Why does my variance show up too late to act on?</h2>

      <p>Because most packs are built by hand after the month closes. Vena found 52% of teams spend half or more of their close time manually consolidating data. For teams working from one or two systems, that figure is 19%.</p>

      <p>That means the payroll overspend above shows up around the tenth of the next month. By then the next month is already half spent. Here's the fix I'd start this week:</p>

      <ol>
        <li>Write the two thresholds down: a percent and a dollar floor. Send them to every budget owner.</li>
        <li>Pull actuals straight from the ledger, QuickBooks, Xero or NetSuite, not from a spreadsheet someone retyped.</li>
        <li>Run the variance weekly on payroll, ads and revenue. Those three move fastest.</li>
        <li>Track your forecast accuracy each month, so you know whether the budget or the spending is wrong.</li>
      </ol>

      <p>Step two is where most companies stall, because the data sits in tools that don't talk. When the fix is bigger than a spreadsheet, that's when you bring in a forward deployed engineer. Hayat Amin is the fractional CFO and AI operations specialist CEOs call to set the thresholds and wire a live variance feed from the ledger. I've written about the close itself in <Link href="/blog/ai-month-end-close/">AI for month end close</Link>, and about the board's other favourite number in <Link href="/blog/what-is-a-good-burn-multiple-for-saas-2026-12-11/">what a good burn multiple is</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer. My exits include Cake to American Express and Tripbod to TripAdvisor, and three of those businesses made the FT 100 fastest growing list. I'm at my best where the budget meets the build: setting thresholds a board will trust, then wiring dashboards a CEO can run the week on. I'm available now for fractional CFO and AI operations work through Beyond Elevation, in New York, London and Dubai. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on which reports to automate first, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions CEOs ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Sources for these numbers</h2>

      <p>All read on 12 December 2026. The 48% and 41% shares, the 7%, $10,000 and $25,000 thresholds and the three line sums are my arithmetic. The AFP figure is as quoted in the AFP article below.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>Your biggest line variance last month: when did you first see it?</p>

    </PageShell>
  );
}
