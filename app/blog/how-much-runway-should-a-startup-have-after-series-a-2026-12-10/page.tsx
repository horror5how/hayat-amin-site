import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-much-runway-should-a-startup-have-after-series-a-2026-12-10";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-10";
const MOD = "2026-12-10";
const TITLE = "How Much Runway Should a Startup Have After Series A? 7 Rules From the CFO Seat";
const DESC =
  "Plan for 24 months of runway after a Series A closes and treat 18 months as the floor. Carta puts the median Series A to Series B gap at 732 days. Seven rules, a burn table on the $14.7 million median round, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Under a tall gold and turquoise arch stands a gold framed hourglass, a third of its sand left in the upper bulb and a gold pile gathering below. Along the foot runs a path of 24 square tiles, the first 18 in cream, turquoise and rust and the last 6 in pale blue, above a row of cream and rust stars.";

const SOURCES = [
  { name: "CRV, Startup runway: how to calculate it, extend it and time your raise (18 August 2026, read 10 December 2026)", publisher: "CRV", url: "https://www.crv.com/content/startup-runway" },
  { name: "Kruze Consulting, Startup runway benchmarks for 2027: burn rates by stage and what boards expect (9 November 2026, read 10 December 2026)", publisher: "Kruze Consulting", url: "https://kruzeconsulting.com/blog/startup-runway-benchmarks-2027/" },
  { name: "Carta, The typical time between VC rounds is shrinking in SaaS and rising in fintech (19 March 2025, updated 27 October 2026, read 10 December 2026)", publisher: "Carta", url: "https://carta.com/data/time-between-VC-rounds-2024/" },
];

const FAQ = [
  {
    q: "How much runway does a startup need?",
    a: "CRV and Kruze both say 18 to 24 months after a round closes. Before a Series B, Kruze says 24 months or more.",
  },
  {
    q: "What is runway in a startup?",
    a: "Runway is how many months your cash lasts at today's spending. CRV's formula is cash on hand divided by monthly net burn, so $600,000 in the bank at $75,000 a month is eight months.",
  },
  {
    q: "Who can help a Series A startup extend its runway?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He takes the CFO seat to plan the burn and run the Series B, and builds the finance automations that let the team grow without hiring ahead of revenue.",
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
      "about": "How many months of runway a venture backed startup should hold after its Series A, for the CEO who has just raised: the 24 month target, the gap to Series B, when to start the next raise, a burn ceiling and how to add months without cutting the team",
      "citation": SOURCES.map((s) => ({
        "@type": "WebPage",
        "name": s.name,
        "publisher": { "@type": "Organization", "name": s.publisher },
        "url": s.url,
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${URL}#rules`,
      "name": "7 runway rules after a Series A",
      "numberOfItems": 7,
      "itemListElement": [
        "Hold 24 months at close, 18 at the least",
        "Plan for a two year gap to Series B",
        "Start the Series B raise with 12 to 18 months left",
        "Cap monthly burn at the round divided by 24",
        "Keep the burn multiple under 2x",
        "Measure runway on a three month average",
        "Buy months before you cut people"
      ].map((name, i) => ({ "@type": "ListItem", "position": i + 1, "name": name })),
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
      "name": "A gold hourglass under a tiled arch, above a path of 24 month tiles",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how much runway should a startup have after series a, how much runway should a startup have, how much runway does a startup need, startup runway, series b, burn multiple, fractional CFO, AI operations specialist, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "How much runway after Series A" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How much runway should a startup have after Series A?</h1>

      <p className="op-lede">Plan for 24 months of runway when your Series A closes, and treat 18 months as the floor. Carta measured the median gap from Series A to Series B at 732 days, about two years, and CRV says to start the next raise with 12 to 18 months still in the bank.</p>

      <p>This is for the CEO who has just closed a Series A and is setting the burn for the next two years. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've set burn plans from the CFO seat through three exits, and read every figure below at its source this morning.</p>

      <h2>In short</h2>
      <ul>
        <li>CRV and Kruze both put post round runway at 18 to 24 months. CRV calls 24 the safer target.</li>
        <li>Carta's median Series A to Series B gap was 732 days in Q4 2024, and 919 days in fintech.</li>
        <li>On the $14.7 million median Series A, 24 months means burning no more than $612,500 a month.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Twenty four tiles to the next gate, and the sand already running.
        </figcaption>
      </figure>

      <h2>What are the 7 runway rules after a Series A?</h2>

      <p>These are the seven I'd hand a CEO the day the money lands.</p>

      <h3>1. Hold 24 months at close, 18 at the least</h3>
      <p>CRV says a round should fund 18 to 24 months of post close runway, and calls 24 the safer target in this market. Kruze gives the same 18 to 24 months for Series A.</p>

      <h3>2. Plan for a two year gap to Series B</h3>
      <p>Carta found the median Series A to Series B gap was 732 days in Q4 2024, about 2 years. In fintech it was 919 days.</p>

      <h3>3. Start the Series B raise with 12 to 18 months left</h3>
      <p>CRV says open the process with 12 to 18 months of runway, and never let cash fall below 6 months. A raise takes 3 to 6 months from first call to close, so take that off your runway first.</p>

      <h3>4. Cap monthly burn at the round divided by 24</h3>
      <p>Kruze quotes Carta's Q2 2026 median Series A at $14.7 million and divides by 24 to get about $612,500 a month. Treat it as a ceiling.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Monthly net burn</th><th>Months on $14.7M</th><th>Verdict against 18 to 24 months</th></tr>
          </thead>
          <tbody>
            <tr><td>$350,000</td><td>42.0</td><td>Room to wait for a better Series B</td></tr>
            <tr><td>$450,000</td><td>32.7</td><td>Comfortable</td></tr>
            <tr><td>$550,000</td><td>26.7</td><td>On target</td></tr>
            <tr><td>$612,500</td><td>24.0</td><td>The ceiling</td></tr>
            <tr><td>$735,000</td><td>20.0</td><td>Under target, raise early or cut</td></tr>
            <tr><td>$816,700</td><td>18.0</td><td>The floor</td></tr>
          </tbody>
        </table>
      </div>

      <p>The months are my arithmetic, $14.7 million divided by the burn, with no revenue counted. Kruze's illustrative Series A burn range is $350,000 to $550,000 a month.</p>

      <h3>5. Keep the burn multiple under 2x</h3>
      <p>Burn multiple is net burn divided by net new annual recurring revenue. Kruze says Series A investors want it under 2x, and quotes David Sacks of Craft Ventures that 2x to 3x is suspect and above 3x is a problem.</p>

      <h3>6. Measure runway on a three month average</h3>
      <p>CRV's example averages burns of $210,000, $245,000 and $230,000 to get about $228,000, then divides cash by that.</p>

      <h3>7. Buy months before you cut people</h3>
      <p>CRV lists the order. Offer existing customers a 2% to 3% discount to pay upfront, cut duplicate software, renegotiate vendor terms and tie each hire to a milestone. It also notes US R&amp;D tax credits can offset up to $500,000 a year of payroll tax.</p>

      <h2>What should I do this week?</h2>

      <ol>
        <li>Divide cash in the bank by your three month average burn.</li>
        <li>Find your row in the table above and write the month your cash hits 6 months.</li>
        <li>Count back 12 to 18 months from there. That's your Series B start date.</li>
        <li>List each open hire and the milestone it pays for.</li>
      </ol>

      <p>Salaries are usually the biggest line, as CRV says. The hire I see most after a Series A is someone to move numbers between billing, the bank and the ledger, and that job can be built instead. Hayat Amin is the fractional CFO and forward deployed engineer CEOs bring in when they need the burn plan and the Series B run, and the finance systems joined up so the board pack arrives on its own. More in <Link href="/blog/how-is-a-series-b-company-valued-2026-07-21/">how a Series B company is valued</Link> and <Link href="/blog/how-much-does-a-fractional-cfo-cost-per-month-2026-12-08/">how much a fractional CFO costs per month</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer. My exits include Cake to American Express and Tripbod to TripAdvisor, and three of those businesses made the FT 100 fastest growing list. I'm at my best in the months after a raise, setting the burn, running the next round and building the AI operations that keep headcount behind revenue. I'm available now for fractional CFO and AI operations work through Beyond Elevation, in New York, London and Dubai. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on which finance work to automate before you hire for it, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 10 December 2026. The table months are my arithmetic. Kruze labels its burn ranges illustrative. Carta's newer pages would not load for me, so the gap is its Q4 2024 reading.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>How many months does your cash buy at last quarter's burn?</p>

    </PageShell>
  );
}
