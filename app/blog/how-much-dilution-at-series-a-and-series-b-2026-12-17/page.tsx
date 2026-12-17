import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-much-dilution-at-series-a-and-series-b-2026-12-17";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-17";
const MOD = "2026-12-17";
const TITLE = "How Much Dilution at Series A and Series B? 7 Numbers From the CFO Seat";
const DESC =
  "Founders sell a median 18% of the company at Series A and 12% at Series B, in Carta's July 2026 data on over 1,000 software rounds. Together that cuts your stake by about 28%. Seven numbers and a worked ownership table, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Under a tall gold and turquoise arch sits a round gold medallion with two wedges pulled out of it, a wider turquoise wedge and a narrower rust wedge, while the gold remainder keeps a ring of cream stars around a lapis star at its centre. A row of cream, turquoise and rust stars runs along the foot.";

const SOURCES = [
  { name: "Carta, VC startup fundraising benchmarks from 1,000 rounds (Peter Walker, 10 July 2026, read 17 December 2026)", publisher: "Carta", url: "https://carta.com/data/linkedin-vc-fundraising-benchmarks-2026/" },
  { name: "Carta, Founder Ownership Report 2026 (12 March 2026, read 17 December 2026)", publisher: "Carta", url: "https://carta.com/data/founder-ownership-2026/" },
  { name: "Carta, State of Private Markets: Q3 2026 (5 November 2026, read 17 December 2026)", publisher: "Carta", url: "https://carta.com/data/state-of-private-markets-q3-2026-full-report/" },
  { name: "Carta, Option pools guide: how to size your employee option pool (updated December 2026, read 17 December 2026)", publisher: "Carta", url: "https://carta.com/learn/startups/equity-management/option-pool/" },
];

const FAQ = [
  {
    q: "How much dilution per round is normal?",
    a: "In Carta's July 2026 data the median was 18% at seed, 18% at Series A, 12% at Series B, under 10% at Series C and 8% at Series D.",
  },
  {
    q: "What is the average Series A dilution?",
    a: "The median Series A sold 18% in Carta's software rounds from the six months to July 2026: $14.4 million raised at an $80 million valuation.",
  },
  {
    q: "Who can help a founder keep dilution down at Series A or Series B?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He sizes the round, models the cap table and builds the finance automations that let a company raise less.",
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
      "about": "How much of the company founders sell at Series A and Series B, for the CEO who has raised and is planning the next round: the median dilution per round, what the two rounds take together, founder ownership after each, the option pool and how to raise with less dilution",
      "citation": SOURCES.map((s) => ({
        "@type": "WebPage",
        "name": s.name,
        "publisher": { "@type": "Organization", "name": s.publisher },
        "url": s.url,
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${URL}#numbers`,
      "name": "7 dilution numbers for Series A and Series B",
      "numberOfItems": 7,
      "itemListElement": [
        "18% sold at Series A",
        "12% sold at Series B",
        "About 28% of your stake gone across both rounds",
        "36% founding team ownership after Series A",
        "27.3% or 21.8% after Series B",
        "10% to 15% for the option pool",
        "21% fewer rounds closing"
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
      "name": "A gold medallion under an arch with a turquoise and a rust wedge pulled out",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how much dilution at series a and series b, series a dilution, series b dilution, typical series a dilution, how much dilution per round, founder ownership, option pool, fractional CFO, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "Dilution at Series A and Series B" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How much dilution at Series A and Series B?</h1>

      <p className="op-lede">Founders sell a median 18% of the company at Series A and 12% at Series B. That's Carta's July 2026 read of over 1,000 software rounds from the previous six months. Taken together, the two rounds cut whatever stake you hold before the A by about 28%.</p>

      <p>This is for the CEO who has raised and wants to know what the next cheque costs in ownership. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've sat on the company side through three exits, and read every figure below at source today.</p>

      <h2>In short</h2>
      <ul>
        <li>Carta's median Series A raised $14.4 million at an $80 million valuation, which is 18% sold.</li>
        <li>The median Series B raised $25 million at a $191 million valuation, with 12% sold.</li>
        <li>Carta's 2026 founder report puts the median founding team at 36% after a Series A.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Two wedges out of the medallion, and the gold still holds most of it.
        </figcaption>
      </figure>

      <h2>What are the 7 dilution numbers to know before Series A and Series B?</h2>

      <h3>1. 18% sold at Series A</h3>
      <p>Carta's median Series A in its July 2026 benchmark sold 18% of the company, lower than at any point in the last few years. The sample was software only, with no bridges.</p>

      <h3>2. 12% sold at Series B</h3>
      <p>The median Series B sold 12%, raising $25 million at a $191 million valuation. Each later round sells less: under 10% at Series C and 8% at Series D.</p>

      <h3>3. About 28% of your stake gone across both rounds</h3>
      <p>Dilution multiplies, it doesn't add. Keep 82% of your stake at the A and 88% of that at the B, and you hold 72.2% of what you started with. That's my arithmetic on Carta's medians.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Series A deal</th><th>Founders after A</th><th>After a 12% Series B</th></tr>
          </thead>
          <tbody>
            <tr><td>15% sold</td><td>47.6%</td><td>41.9%</td></tr>
            <tr><td>18% sold (Carta median)</td><td>45.9%</td><td>40.4%</td></tr>
            <tr><td>20% sold</td><td>44.8%</td><td>39.4%</td></tr>
            <tr><td>25% sold</td><td>42.0%</td><td>37.0%</td></tr>
            <tr><td>18% sold, plus a 5 point pool top up</td><td>43.6%</td><td>38.4%</td></tr>
          </tbody>
        </table>
      </div>

      <p>Every row starts the founding team at 56%, Carta's median after seed. The pool row is simplified: I take the extra 5 points off the founders before the round.</p>

      <h3>4. 36% founding team ownership after Series A</h3>
      <p>Carta's Founder Ownership Report 2026 puts the median founding team at 36% after a Series A, on rounds from 2021 to 2025. Digital companies hold 37.5% and physical ones 30.5%. Older rounds sold more, so it sits below the table.</p>

      <h3>5. 27.3% or 21.8% after Series B</h3>
      <p>At Series B, the same report has the median AI founding team on 27.3% and the median non AI team on 21.8%. Carta puts the gap down to a split between the most sought after AI companies and everyone else.</p>

      <h3>6. 10% to 15% for the option pool</h3>
      <p>Carta cites HSBC Innovation Banking's 2026 Term Sheet Guide: most pools are 10% to 15%, and 10% is the most common. If an investor wants the pool raised from 5% to 15% before closing, Carta notes the extra 10% comes out of existing holders, mainly you.</p>

      <h3>7. 21% fewer rounds closing</h3>
      <p>Carta's Q3 2026 report says median dilution keeps falling at every stage. It also says deal count was down 21% year on year. Low dilution only helps you if the round closes.</p>

      <h2>How do I take less dilution in my next round?</h2>

      <p>Raise less, at a higher valuation, with a pool sized to a real hiring plan. This week:</p>

      <ol>
        <li>Pull your fully diluted cap table and write today's founding team percentage.</li>
        <li>Find your row in the table above.</li>
        <li>List every hire for the next 12 to 18 months with its grant, as Carta advises, and size the pool to that list.</li>
        <li>Work out the cash the plan needs, then test what 15%, 18% and 20% sold would value you at.</li>
      </ol>

      <p>The cheapest dilution is money you never raise. The roles moving numbers between billing, the bank and the ledger can often be built instead of hired. Hayat Amin is the fractional CFO and forward deployed engineer CEOs bring in to size the round, negotiate the pool and build that automation. More in <Link href="/blog/how-long-between-series-a-and-series-b-2026-12-16/">how long between Series A and Series B</Link> and <Link href="/blog/how-is-a-series-b-company-valued-2026-07-21/">how a Series B company is valued</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology and sold three companies as chief financial officer. My exits include Cake to American Express and Tripbod to TripAdvisor, and three of those businesses made the FT 100 fastest growing list. I'm at my best between rounds, sizing the raise and building the AI operations that keep the burn low. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on which finance work to automate before you raise for it, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 17 December 2026. The founder medians cover 2021 to 2025 rounds. The table and the 28% are my arithmetic.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>What percentage does your founding team hold today, fully diluted?</p>

    </PageShell>
  );
}
