import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-long-between-series-a-and-series-b-2026-12-16";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-16";
const MOD = "2026-12-16";
const TITLE = "How Long Between Series A and Series B? The 2026 Benchmark in Months";
const DESC =
  "The median gap between Series A and Series B is 746 days, about 24.5 months, in Carta's Q3 2026 data, down from a peak of 1,045 days. Plan for 31 months of runway. The benchmark table and a worked burn sum, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. A short gold arch stands on the left with a turquoise star inside it, and a taller gold arch stands on the right with a rust and gold star. Between them a turquoise path winds up and down, marked by twenty four small square tiles in cream, turquoise, rust and gold. A gold hourglass with rust caps hangs above the middle of the path, and a row of small stars runs along the foot.";

const SOURCES = [
  { name: "Carta, State of Private Markets: Q1 2025 (read 16 December 2026)", publisher: "Carta", url: "https://carta.com/data/state-of-private-markets-q1-2025-full-report/" },
  { name: "Carta Data LinkedIn archive, Peter Walker, VC Startup Fundraising Benchmarks From 1000 Rounds (10 July 2026, read 16 December 2026)", publisher: "Carta", url: "https://carta.com/data/linkedin-time-between-startup-rounds-improving/" },
  { name: "SaaStr, 5 interesting learnings from Carta's Q3 2026 data (read 16 December 2026)", publisher: "SaaStr", url: "https://www.saastr.com/5-interesting-learnings-from-cartas-q3-2026-data-100b-raised-in-six-months-21-fewer-deals-and-1-in-3-series-a-rounds-is-a-..." },
  { name: "High Alpha, SaaS Fundraising in 2026: What Data Tells Us About the Process (13 February 2026, read 16 December 2026)", publisher: "High Alpha", url: "https://www.highalpha.com/blog/saas-fundraising-in-2026-what-data-tells-us-about-the-process" },
];

const FAQ = [
  {
    q: "How long does Series A funding last?",
    a: "Plan for about 31 months. Carta's Q3 2026 data puts the median gap to Series B at 746 days, roughly 24.5 months, and most founders then spend 4 to 6 months raising. Runway that ends at month 24 leaves no room for the raise.",
  },
  {
    q: "What is the difference between Series A and Series B?",
    a: "Size and proof. Carta's July 2026 software medians show a Series A of $14.4M at an $80M valuation, and a Series B of $25M at $191M. Series A buys a working sales engine. Series B pays to scale one that already works.",
  },
  {
    q: "Who can help a startup get from Series A to Series B?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He sits beside founders from the first investor conversation to the wire transfer, and builds the finance systems that keep burn and runway visible every week.",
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
      "about": "How long startups take between Series A and Series B in 2026: the Carta median gap in days and months, how long the raise itself takes, round sizes and dilution at each stage, a worked burn sum for runway, and when to bring in a fractional CFO",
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
      "name": "Two arches and the winding road of months between them",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how long between series a and series b, time between series a and series b, how long does series a funding last, difference between series a and series b, series a vs series b, fractional CFO, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "How long between Series A and Series B" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How long between Series A and Series B?</h1>

      <p className="op-lede">About two years. Carta's Q3 2026 data puts the median gap at 746 days, roughly 24.5 months, down from a peak of 1,045 days. In Q1 2025 it was 2.8 years, the longest Carta had on record. Add 4 to 6 months for the raise, and plan your Series A to last about 31 months.</p>

      <p>This is for the founder who has just closed a Series A and is setting the burn. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've sold three companies as CFO, and the gap to the next round is the number I'd plan the whole budget around.</p>

      <h2>In short</h2>
      <ul>
        <li>The median Series A to Series B gap was 746 days in Carta's Q3 2026 data, about 24.5 months.</li>
        <li>47% of SaaS founders in High Alpha's benchmarks spent 4 to 6 months actively raising, and 14% took 7 to 12.</li>
        <li>Carta's July 2026 software medians: a $14.4M Series A at 18% dilution, then a $25M Series B at 12%.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Two arches, twenty four tiles of road between them, and an hourglass over the middle.
        </figcaption>
      </figure>

      <h2>What is the median gap, and how has it moved?</h2>

      <p>It stretched to almost three years, then came back towards two. Here are the readings I could source this week.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Measure</th><th>Figure</th><th>In months</th><th>Source</th></tr>
          </thead>
          <tbody>
            <tr><td>Median A to B gap, Q1 2025</td><td>2.8 years</td><td>About 34</td><td>Carta</td></tr>
            <tr><td>Peak A to B gap</td><td>1,045 days</td><td>About 34</td><td>Carta, via SaaStr</td></tr>
            <tr><td>Median A to B gap, Q3 2026</td><td>746 days</td><td>About 24.5</td><td>Carta, via SaaStr</td></tr>
            <tr><td>Time spent actively raising (47% of founders)</td><td>4 to 6 months</td><td>4 to 6</td><td>High Alpha</td></tr>
            <tr><td>Time spent actively raising (14% of founders)</td><td>7 to 12 months</td><td>7 to 12</td><td>High Alpha</td></tr>
          </tbody>
        </table>
      </div>

      <p>The month figures are my conversion from days and years.</p>

      <h2>How much runway should my Series A buy?</h2>

      <p>Enough to cover the median gap plus the raise itself. I use 31 months: 24.5 months to get Series B ready, then 6 months to raise it.</p>

      <p>Run it on the median round. You raise $14.4M. Divide by 31 months and your average monthly burn can't go above about $465,000. If the gap swings back to the 2025 peak of 34 months, you need 40 months. The same $14.4M then allows about $360,000 a month.</p>

      <p>That's a $105,000 a month difference, set by a number you don't control. Those sums are my arithmetic on the Carta and High Alpha figures.</p>

      <p>Plan for the short case and a slow quarter can force a bridge. SaaStr's read of Carta's Q3 2026 data puts the Series A bridge rate at 32%, up from 29% in 2025.</p>

      <h2>What has to be true before I raise Series B?</h2>

      <p>Investors are paying for growth they can check. Carta's median Series B was $25M at a $191M valuation, with 12% of the company sold.</p>

      <p>That price needs clean numbers: monthly revenue by customer, gross margin, burn and a cash forecast the board already trusts.</p>

      <h2>What should I do this week?</h2>

      <ol>
        <li>Write down your Series A close date and add 24 months. That's your target date to start the raise.</li>
        <li>Divide cash in the bank by months left to that date plus 6. Compare the answer with your real burn.</li>
        <li>If burn runs higher, cut or re-sequence hires now, not at month 18.</li>
        <li>Pick the five numbers a Series B investor will ask for and make each one update weekly.</li>
      </ol>

      <h2>When do I need someone to own this?</h2>

      <p>Once the board asks for a runway date you can't defend, or the finance numbers take a week to pull, the plan needs an owner. Hayat Amin is the fractional CFO founders bring in to set the burn against the round, and the forward deployed engineer and AI operations specialist who connects the bank, billing and the ledger so runway updates every week. For the runway benchmark by stage, see <Link href="/blog/how-much-runway-should-a-startup-have-after-series-a-2026-12-10/">how much runway a startup should have after Series A</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer, and three of those businesses made the FT 100 fastest growing list. I sit beside the founder from the first investor conversation to the wire transfer, so I know what a Series B investor checks first. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on your burn and runway before the next round, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 16 December 2026. The Q3 2026 gap figures come from SaaStr's summary of Carta data, since Carta's own page blocked my reader. The month conversions and the $465,000, $360,000 and $105,000 sums are my arithmetic. This is not investment advice.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>What date does your current runway run out?</p>

    </PageShell>
  );
}
