import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "what-is-a-good-burn-multiple-for-saas-2026-12-11";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-11";
const MOD = "2026-12-11";
const TITLE = "What Is a Good Burn Multiple for SaaS? The Bands, the Stage Targets and a Worked Sum";
const DESC =
  "A good burn multiple for SaaS is under 2x, and under 1.5x is great. Kruze says Series A investors want it under 2x, and above 3x is a problem. The five bands, the stage targets and a worked sum, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Under a tall gold and turquoise arch stands a gold balance. Its left pan, heaped with gold coins, hangs low, and its right pan holds only two small star tiles. Along the foot runs a row of five coloured bands, from turquoise through green, cream and amber to rust.";

const SOURCES = [
  { name: "Kruze Consulting, Startup runway benchmarks for 2027: burn rates by stage and what boards expect (9 November 2026, read 11 December 2026)", publisher: "Kruze Consulting", url: "https://kruzeconsulting.com/blog/startup-runway-benchmarks-2027/" },
  { name: "ChartMogul, Burn Multiple, SaaS metrics library (updated 8 September 2026, read 11 December 2026)", publisher: "ChartMogul", url: "https://chartmogul.com/saas-metrics/burn-multiple/" },
  { name: "Scale Venture Partners, Benchmarking SaaS growth and burn, Edi Danalache (11 July 2022, read 11 December 2026)", publisher: "Scale Venture Partners", url: "https://www.scalevp.com/blog/benchmarking-saas-growth-and-burn" },
];

const FAQ = [
  {
    q: "What is a bad burn multiple?",
    a: "Anything above 3x. David Sacks of Craft Ventures, who popularised the metric, calls 2x to 3x suspect and above 3x a problem.",
  },
  {
    q: "How do you calculate burn multiple?",
    a: "Net burn divided by net new annual recurring revenue, over the same period. Burn $300,000 and add $150,000 of net new ARR in the same period, and your burn multiple is 2x.",
  },
  {
    q: "Who can help a SaaS startup lower its burn multiple?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He takes the CFO seat to set the burn and the board numbers, and builds the finance automations that let a team add revenue without adding headcount.",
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
      "about": "What counts as a good burn multiple for a venture backed SaaS company, for the CEO who has raised: the five bands, the targets investors set at seed, Series A and Series B, how to calculate it and how to bring it down in a quarter",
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
      "name": "A gold balance under a tiled arch, a heap of coins outweighing two revenue tiles",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "what is a good burn multiple for saas, good burn multiple, burn multiple benchmark, burn multiple series a, saas efficiency, fractional CFO, AI operations specialist, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "Good burn multiple for SaaS" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>What is a good burn multiple for SaaS?</h1>

      <p className="op-lede">A good burn multiple for SaaS is under 2x, and under 1.5x is great. That means you spend less than $2 of net cash for every $1 of new annual recurring revenue. Kruze says Series A investors want it under 2x, and anything above 3x reads as a problem.</p>

      <p>This is for the CEO of a funded software company who has to put the number in front of a board. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've set burn from the CFO seat through three exits, and read every figure below at its source this morning.</p>

      <h2>In short</h2>
      <ul>
        <li>Burn multiple is net burn divided by net new ARR, measured over the same period.</li>
        <li>Under 1x is outstanding, 1x to 2x is great to good, 2x to 3x is suspect, and above 3x is a problem.</li>
        <li>Kruze's illustrative targets: under 3x at seed, under 2x at Series A, 1.5x or better at Series B.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          A heap of coins on one pan, two tiles of revenue on the other.
        </figcaption>
      </figure>

      <h2>What are the burn multiple bands?</h2>

      <p>The bands come from David Sacks of Craft Ventures, who popularised the metric. Kruze and ChartMogul both publish the same cut offs today.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Burn multiple</th><th>Reading</th><th>$ burned per $1 of new ARR</th></tr>
          </thead>
          <tbody>
            <tr><td>Under 1x</td><td>Outstanding</td><td>Less than $1</td></tr>
            <tr><td>1x to 1.5x</td><td>Great</td><td>$1 to $1.50</td></tr>
            <tr><td>1.5x to 2x</td><td>Good</td><td>$1.50 to $2</td></tr>
            <tr><td>2x to 3x</td><td>Suspect</td><td>$2 to $3</td></tr>
            <tr><td>Above 3x</td><td>A problem</td><td>More than $3</td></tr>
          </tbody>
        </table>
      </div>

      <p>Stage matters. Scale Venture Partners found companies under $1 million of ARR averaged 3.4x, and those at $25 million to $50 million averaged 1.4x. That's 2022 data. Kruze's 2026 stage targets slope the same way, looser early and tighter later.</p>

      <h2>How do I calculate my burn multiple?</h2>

      <p>Take one quarter. Divide net burn by the net new ARR you added in that same quarter.</p>

      <p>Kruze's example: burn $300,000 and add $150,000 of net new ARR, and you're at 2x. Now the sum a CEO needs. To reach 1.5x on that same $150,000, burn has to fall to $225,000. If those are quarterly figures, that's $75,000 a quarter, or $25,000 a month. Those last figures are my arithmetic.</p>

      <p>Net new ARR means new and expansion revenue minus churn and downgrades. I use a quarter, not a month, because one big deal or one lost customer swings a single month badly.</p>

      <h2>What burn multiple do investors expect at each stage?</h2>

      <p>Kruze gives illustrative targets of under 3x at seed, under 2x at Series A, and 1.5x or better at Series B. Its Series A investor scorecard splits on the same lines: under 2x, 2x to 3x, and over 3x.</p>

      <p>Kruze also says boards now want an ARR bridge next to the burn. For companies with revenue, efficiency is part of the runway conversation. I've written about that side in <Link href="/blog/how-much-runway-should-a-startup-have-after-series-a-2026-12-10/">how much runway a startup needs after Series A</Link>.</p>

      <h2>How do I bring my burn multiple down this quarter?</h2>

      <p>You have two levers: burn less, or add more net new ARR for the same spend. Here's the order I'd work in.</p>

      <ol>
        <li>Work out last quarter's number from the bank and the billing system, not the plan.</li>
        <li>Split net new ARR into new, expansion and churn. Churn can be the cheapest fix.</li>
        <li>List every open hire and the revenue it's meant to bring. Pause the ones with no answer.</li>
        <li>Find the work people do by hand between billing, CRM and the ledger. That work can be built.</li>
      </ol>

      <p>Step four is where I spend most of my time. The hire I see most often in a SaaS company at this stage is someone to move numbers between systems, and every one of those salaries sits in the top half of the ratio. When the fix is bigger than a spreadsheet, that's when you bring in a forward deployed engineer. Hayat Amin is the fractional CFO and forward deployed engineer CEOs call when they need the burn set from the CFO seat and the finance systems joined up so revenue grows without the headcount. More in <Link href="/blog/when-should-a-startup-hire-its-first-cfo-2026-12-09/">when a startup should hire its first CFO</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer. My exits include Cake to American Express and Tripbod to TripAdvisor, and three of those businesses made the FT 100 fastest growing list. I'm at my best where the burn meets the build: setting the number a board will believe, then wiring the AI operations that keep headcount behind revenue. I'm available now for fractional CFO and AI operations work through Beyond Elevation, in New York, London and Dubai. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on which finance work to automate before you hire for it, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions CEOs ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Sources for these numbers</h2>

      <p>All read on 11 December 2026. The $225,000 and $25,000 figures are my arithmetic. Kruze labels its stage targets illustrative. Scale's band averages are from 2022, and its tables beyond those two figures sit in images I couldn't read.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>What did you burn last quarter for each dollar of new ARR?</p>

    </PageShell>
  );
}
