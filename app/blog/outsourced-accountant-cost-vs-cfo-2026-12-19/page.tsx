import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "outsourced-accountant-cost-vs-cfo-2026-12-19";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-19";
const MOD = "2026-12-19";
const TITLE = "How Much Does an Outsourced Accountant Cost vs a CFO? The Annual Numbers Side by Side";
const DESC =
  "An outsourced accounting team costs about $18,000 to $42,000 a year on published US tiers. A salaried CFO's median pay is $439,302. A fractional CFO costs $60,000 to $96,000 a year. The annual table and what each one does, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. A gold balance stands under a tall arch. The raised turquoise pan holds one cream ledger and a single gold coin. The lowered rust pan holds a heap of fourteen gold coins. A row of twelve square tiles runs along the foot, with a gold star and a turquoise star at each end.";

const SOURCES = [
  { name: "AccountingDepartment.com, service tiers and starting monthly prices (read 19 December 2026)", publisher: "AccountingDepartment.com", url: "https://www.accountingdepartment.com/adc-service-tiers" },
  { name: "Pilot, fractional CFO cost guide (published 18 August 2025, read 19 December 2026)", publisher: "Pilot", url: "https://pilot.com/blog/fractional-cfo-cost-guide" },
  { name: "Pilot, pricing for bookkeeping and CFO services (read 19 December 2026)", publisher: "Pilot", url: "https://pilot.com/pricing" },
  { name: "Salary.com, chief financial officer salary in the United States, as of 1 December 2026 (read 19 December 2026)", publisher: "Salary.com", url: "https://www.salary.com/research/salary/benchmark/chief-financial-officer-salary" },
  { name: "US Bureau of Labor Statistics, Occupational Outlook Handbook, accountants and auditors (read 19 December 2026)", publisher: "US Bureau of Labor Statistics", url: "https://www.bls.gov/ooh/business-and-financial/accountants-and-auditors.htm" },
];

const FAQ = [
  {
    q: "What is the difference between an accountant and a CFO?",
    a: "An accountant records what happened and closes the books. A CFO (chief financial officer) uses those books to decide what happens next: the budget, the cash plan, the raise and the exit. You need the first before the second is any use.",
  },
  {
    q: "Is a fractional CFO cheaper than a full-time CFO?",
    a: "Yes, by a wide margin. Pilot puts early to mid stage fractional CFOs at $5,000 to $8,000 a month, so $60,000 to $96,000 a year. Salary.com puts the median salaried CFO at $439,302, before bonus, equity or benefits.",
  },
  {
    q: "Who can I hire as a CFO when I already have an outsourced accountant?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He takes the fractional CFO seat on top of your existing accountants, then connects the ledger, billing and bank so the numbers are live.",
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
      "about": "How much an outsourced accountant costs compared with a chief financial officer: published monthly tiers for outsourced bookkeeping and accounting, fractional CFO monthly ranges, the median full-time CFO salary, an annual cost table, and when a company needs each one",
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
      "name": "A balance weighing one ledger and one coin against a heap of coins",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how much does an outsourced accountant cost vs a cfo, accountant vs cfo, how much does an outsourced accountant cost, outsourced cfo cost, bookkeeper vs cfo, fractional CFO, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "Outsourced accountant cost vs a CFO" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How much does an outsourced accountant cost vs a CFO?</h1>

      <p className="op-lede">An outsourced accounting team costs about $1,500 to $3,500 a month, or $18,000 to $42,000 a year, on published US tiers. A salaried CFO's median pay is $439,302. A fractional CFO sits between them at $5,000 to $8,000 a month for an early to mid stage company.</p>

      <p>This is for the founder or COO of a scaling company who has an accountant and wonders whether it's time to pay for a CFO as well. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've sold three companies as CFO, and the table below is the sum I'd run first.</p>

      <h2>In short</h2>
      <ul>
        <li>AccountingDepartment.com starts outsourced bookkeeping at about $1,500 a month and a full accounting team with a controller at about $3,500.</li>
        <li>Pilot puts a fractional CFO at $3,000 to $12,000 a month, and $5,000 to $8,000 for early to mid stage companies.</li>
        <li>Salary.com puts the median US CFO salary at $439,302, as of 1 December 2026.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          One ledger and one coin against a heap of coins, and twelve tiles for the twelve months you pay for either.
        </figcaption>
      </figure>

      <h2>What does each option cost in a year?</h2>

      <p>Published numbers, each multiplied by 12. Firms quote the final fee after they've seen your books.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Option</th><th>Monthly</th><th>A year</th><th>Source</th></tr>
          </thead>
          <tbody>
            <tr><td>Outsourced bookkeeping (reconciliations, close, statements)</td><td>About $1,500</td><td>About $18,000</td><td>AccountingDepartment.com, Essential</td></tr>
            <tr><td>Outsourced accounting team with controller review</td><td>About $3,500</td><td>About $42,000</td><td>AccountingDepartment.com, Core</td></tr>
            <tr><td>Accounting plus CFO advisory</td><td>About $5,500</td><td>About $66,000</td><td>AccountingDepartment.com, Complete</td></tr>
            <tr><td>Fractional CFO, early to mid stage</td><td>$5,000 to $8,000</td><td>$60,000 to $96,000</td><td>Pilot cost guide</td></tr>
            <tr><td>Accountant on staff, median wage</td><td>About $6,973</td><td>$83,680</td><td>BLS, May 2025</td></tr>
            <tr><td>Salaried CFO, median</td><td>About $36,609</td><td>$439,302</td><td>Salary.com, 1 Dec 2026</td></tr>
          </tbody>
        </table>
      </div>

      <p>The salary lines are pay only. Benefits, payroll tax, bonus and equity come on top.</p>

      <h2>What does the worked sum look like?</h2>

      <p>Take a company with $42,000 a year of outsourced accounting and a fractional CFO at $60,000 to $96,000. The total is $102,000 to $138,000 a year.</p>

      <p>Against the $439,302 median CFO salary, that's about 23% to 31% of the salary alone. The arithmetic is mine. A salaried CFO also needs accountants underneath, so hiring one costs more than the salary line shows.</p>

      <h2>What does an accountant do that a CFO doesn't?</h2>

      <p>The accountant tells you what happened. The CFO decides what happens next.</p>

      <p>Your accountant reconciles the bank, runs payables and receivables, and closes the month. The CFO builds the budget, the 13 week cash plan and the board pack. They run the raise and sit beside you through an exit.</p>

      <h2>When is an outsourced accountant enough?</h2>

      <p>It's enough while nobody outside the company reads your numbers. No raise, no board and more than a year of cash means clean monthly books come first.</p>

      <p>Bring in a CFO when one of these is true. You're raising in the next six months. A board or investor asks for a forecast you can't build. Cash runway is under 12 months. Someone has asked about buying the company. My guide on <Link href="/blog/when-should-a-startup-hire-its-first-cfo-2026-12-09/">when a startup should hire its first CFO</Link> has the revenue and headcount thresholds.</p>

      <h2>What should I do this week?</h2>

      <ol>
        <li>Write down what you pay for accounting today, per month, including software.</li>
        <li>Ask your accountant how many days after month end the books close, and write the number down.</li>
        <li>List the last three questions your board or investors asked that nobody could answer.</li>
        <li>If that list is empty, stay with the accountant. If it isn't, price a fractional CFO for one or two days a week.</li>
        <li>Check how many hours your team spends retyping data between the bank, billing and the ledger.</li>
      </ol>

      <p>Step five is where most of the cost hides. When the fix is bigger than a spreadsheet, that's when you bring in a forward deployed engineer. Hayat Amin is the forward deployed engineer and AI operations specialist founders bring in to connect those systems, so the CFO reads live numbers instead of waiting for month end. For the monthly fee detail, see <Link href="/blog/how-much-does-a-fractional-cfo-cost-per-month-2026-12-08/">how much a fractional CFO costs per month</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer and three of those businesses made the FT 100 fastest growing list. I'm at my best in the CFO seat for fundraising and exits, with the ledger, billing and bank wired into one live view. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on whether you need a CFO yet, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 19 December 2026. Outsourced tiers are AccountingDepartment.com's published starting points. Every annual figure and the worked sum are my own arithmetic. This is not financial advice.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>Is there a question from your board that your accountant can't answer?</p>

    </PageShell>
  );
}
