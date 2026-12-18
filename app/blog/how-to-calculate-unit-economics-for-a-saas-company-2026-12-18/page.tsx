import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-to-calculate-unit-economics-for-a-saas-company-2026-12-18";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-18";
const MOD = "2026-12-18";
const TITLE = "How to Calculate Unit Economics for a SaaS Company: CAC, LTV and Payback in One Worked Sum";
const DESC =
  "Divide sales and marketing spend by new customers for CAC, then compare it with each customer's monthly gross profit. The median SaaS company earned its CAC back in 16 months in 2025. A worked LTV to CAC sum you can run on your own numbers, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. A gold balance stands under a tall arch. The left pan is rust and holds one gold coin. The right pan is turquoise, hangs lower and holds three. A row of sixteen square tiles in cream, turquoise, rust and gold runs along the foot, with a gold and turquoise star on each side.";

const SOURCES = [
  { name: "Aleph and Benchmarkit, CAC payback period for SaaS in 2026 (2026 SaaS & AI Performance Benchmarks, read 18 December 2026)", publisher: "Aleph", url: "https://www.getaleph.com/answers/cac-payback-period-saas-2026" },
  { name: "David Skok, SaaS Metrics 2.0, a guide to measuring and improving what matters (read 18 December 2026)", publisher: "For Entrepreneurs", url: "https://www.forentrepreneurs.com/saas-metrics-2/" },
  { name: "David Skok, SaaS Metrics 2.0 detailed definitions (read 18 December 2026)", publisher: "For Entrepreneurs", url: "https://forentrepreneurs.com/saas-metrics-2-definitions-2/" },
];

const FAQ = [
  {
    q: "What is a good LTV to CAC ratio for SaaS?",
    a: "Above 3. David Skok's SaaS Metrics 2.0 says the best SaaS businesses run higher than 3, sometimes 7 or 8. Below 3, you are paying too much to win customers or losing them too fast.",
  },
  {
    q: "What is the CAC payback period formula?",
    a: "Sales and marketing spend for the prior period, divided by new ARR times gross margin, times 12. That is the formula Aleph and Benchmarkit use. The 2025 median was 16 months, and under 12 is top tier.",
  },
  {
    q: "Who can help a SaaS company fix its unit economics?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He sets the unit economics as a fractional CFO, then wires CRM, billing and the ledger together so CAC and payback update every week.",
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
      "about": "How to calculate unit economics for a SaaS company: customer acquisition cost, gross margin adjusted lifetime value, the LTV to CAC ratio and CAC payback in months, a worked sum, the 2025 Benchmarkit medians, and how to keep the numbers live",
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
      "name": "A balance weighing one coin of acquisition cost against three of lifetime value",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how to calculate unit economics for a saas company, saas unit economics, saas unit economics metrics, ltv to cac ratio, cac payback period formula, cac payback period benchmark, fractional CFO, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "How to calculate unit economics for a SaaS company" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How to calculate unit economics for a SaaS company</h1>

      <p className="op-lede">Work out three numbers per customer: what it cost to win them (CAC), the gross profit they bring in each month, and how many months they stay. LTV to CAC should sit above 3, and CAC payback under 18 months. The 2025 median SaaS company earned its CAC back in 16 months.</p>

      <p>This is for the founder or COO of a scaling software company who needs one honest answer to "does each new customer make us money?" <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've sold three companies as CFO, and the buyer checked these four numbers before anything else.</p>

      <h2>In short</h2>
      <ul>
        <li>CAC payback is sales and marketing spend divided by new ARR (annual recurring revenue) times gross margin, times 12.</li>
        <li>In Benchmarkit's 2025 data on 198 companies, the median payback was 16 months. The top quartile took 6 months or fewer.</li>
        <li>David Skok's rule: the best SaaS businesses run an LTV to CAC ratio higher than 3.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          One coin of acquisition cost against three of lifetime value, and sixteen tiles of payback underneath.
        </figcaption>
      </figure>

      <h2>What are the formulas?</h2>

      <p>There are four, and each one feeds the next. Use the same period for every input, monthly or annual, never a mix.</p>

      <ol>
        <li>CAC (customer acquisition cost) = sales and marketing spend in the period ÷ new customers won in that period.</li>
        <li>Monthly gross profit per customer = average monthly revenue per account (ARPA) × gross margin.</li>
        <li>LTV (lifetime value) = monthly gross profit per customer ÷ monthly revenue churn rate.</li>
        <li>CAC payback in months = CAC ÷ monthly gross profit per customer.</li>
      </ol>

      <p>Skok's definitions stress the gross margin step. Revenue isn't what pays back CAC. Gross profit is.</p>

      <h2>What does a worked sum look like?</h2>

      <p>Here is an example company, not a client. The inputs are made up so you can swap in your own.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Line</th><th>Input or sum</th><th>Result</th></tr>
          </thead>
          <tbody>
            <tr><td>Sales and marketing spend, last quarter</td><td>Input</td><td>$540,000</td></tr>
            <tr><td>New customers, last quarter</td><td>Input</td><td>20</td></tr>
            <tr><td>CAC</td><td>$540,000 ÷ 20</td><td>$27,000</td></tr>
            <tr><td>ARPA per month</td><td>Input ($18,000 a year)</td><td>$1,500</td></tr>
            <tr><td>Gross margin</td><td>Input</td><td>75%</td></tr>
            <tr><td>Gross profit per customer per month</td><td>$1,500 × 75%</td><td>$1,125</td></tr>
            <tr><td>Monthly revenue churn</td><td>Input</td><td>1.5%</td></tr>
            <tr><td>LTV</td><td>$1,125 ÷ 1.5%</td><td>$75,000</td></tr>
            <tr><td>LTV to CAC</td><td>$75,000 ÷ $27,000</td><td>2.8x</td></tr>
            <tr><td>CAC payback</td><td>$27,000 ÷ $1,125</td><td>24 months</td></tr>
          </tbody>
        </table>
      </div>

      <p>Check it with the Benchmarkit formula. New ARR is 20 × $18,000, so $360,000. Times 75% is $270,000. $540,000 ÷ $270,000 × 12 gives the same 24 months.</p>

      <p>This company sits under Skok's 3x line and right on Benchmarkit's bottom quartile, which takes 24 months or more. Lift ARPA to $1,800 and gross profit becomes $1,350 a month. Payback drops to 20 months and LTV to CAC rises to 3.3x. The arithmetic is mine.</p>

      <h2>How does my company compare?</h2>

      <p>Payback depends on deal size and growth. These are the 2025 medians Aleph and Benchmarkit published in June 2026.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Segment</th><th>Median CAC payback</th></tr>
          </thead>
          <tbody>
            <tr><td>All companies (198 reporting)</td><td>16 months</td></tr>
            <tr><td>Top quartile</td><td>6 months or fewer</td></tr>
            <tr><td>Bottom quartile</td><td>24 months or more</td></tr>
            <tr><td>Annual contracts under $5,000</td><td>11 months</td></tr>
            <tr><td>Annual contracts $50,000 to $100,000</td><td>22 months</td></tr>
            <tr><td>Growing faster than 50% a year</td><td>10 months</td></tr>
          </tbody>
        </table>
      </div>

      <h2>What should I do this week?</h2>

      <ol>
        <li>Pull last quarter's sales and marketing spend from the ledger, salaries and tools included.</li>
        <li>Count new customers from the CRM, closed won in the same quarter.</li>
        <li>Take ARPA and churn from billing, Stripe or whatever you invoice from.</li>
        <li>Run the table above. If payback is over 18 months, look at price and churn before spending more on ads.</li>
        <li>Split the sum by channel or plan. The blended number often hides one channel that never pays back.</li>
      </ol>

      <h2>Why can't I see these numbers every week?</h2>

      <p>Because they live in three systems that don't talk: the CRM, billing and the ledger. Most teams rebuild the sum at quarter end, after the money is spent.</p>

      <p>When the fix is bigger than a spreadsheet, that's when you bring in a forward deployed engineer. Hayat Amin is the forward deployed engineer and AI operations specialist founders bring in to connect those three systems, so CAC, LTV and payback update every Monday. For the margin side of the sum, see <Link href="/blog/what-is-a-good-gross-margin-for-a-software-company-2026-12-14/">what a good gross margin is for a software company</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer, and three of those businesses made the FT 100 fastest growing list. I'm at my best wiring the CRM, billing and ledger into one live view a chief executive can run the week on. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on your CAC and payback, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 18 December 2026. The benchmark medians come from Aleph's summary of the 2026 SaaS &amp; AI Performance Benchmarks it published with Benchmarkit, built on full year 2025 actuals. The example company and every sum in the worked table are my own arithmetic. This is not investment advice.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>What payback number does your own quarter give you?</p>

    </PageShell>
  );
}
