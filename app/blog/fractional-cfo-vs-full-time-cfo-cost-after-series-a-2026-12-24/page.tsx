import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "fractional-cfo-vs-full-time-cfo-cost-after-series-a-2026-12-24";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-24";
const MOD = "2026-12-24";
const TITLE = "Fractional CFO vs full time CFO cost after Series A: the first year sum";
const DESC =
  "After a Series A, a fractional CFO costs about $60,000 to $192,000 a year. A full time startup CFO costs $250,000 to $400,000 all in, plus 0.6% to 1.25% equity. The first year sum, the switch point and what to do this week, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. On the left, a small gold arch holds a hanging lamp and a stack of four gold coins. On the right, a tall gold arch holds a gold key above a rust chest heaped with twenty five coins. Between them grows a young turquoise tree, and a row of twenty four star tiles runs along the foot.";

const SOURCES = [
  { name: "Pilot, how much does a fractional CFO cost (Bridget Martinez, 18 August 2025, read 24 December 2026)", publisher: "Pilot", url: "https://pilot.com/blog/fractional-cfo-cost-guide" },
  { name: "Kruze Consulting, fractional CFO cost: what startups pay (updated 21 August 2024, read 24 December 2026)", publisher: "Kruze Consulting", url: "https://kruzeconsulting.com/blog/startup-cfo-charges/" },
  { name: "Founderpath, SaaS CFO salary benchmarks (updated September 2026, read 24 December 2026)", publisher: "Founderpath", url: "https://founderpath.com/salary-benchmarks/saas/cfo" },
  { name: "Salary.com, chief financial officer salary in the United States, as of 1 December 2026 (read 24 December 2026)", publisher: "Salary.com", url: "https://www.salary.com/research/salary/benchmark/chief-financial-officer-salary" },
  { name: "CRV, when to hire a CFO (19 June 2026, read 24 December 2026)", publisher: "CRV", url: "https://crv.com/content/when-to-hire-a-cfo" },
];

const FAQ = [
  {
    q: "Is a fractional CFO worth it after Series A?",
    a: "For most companies, yes, until about $8 million of ARR (annual recurring revenue). CRV says many companies from seed through Series A run on a controller plus a fractional CFO, and that hiring full time too early creates an expensive role.",
  },
  {
    q: "How much equity does a CFO get at Series A?",
    a: "Kruze Consulting puts an earlier stage full time CFO at 0.6% to 1.25% of the company. Founderpath puts Series A to B CFO grants at 0.5% to 2.0%. Neither quotes equity for fractional CFOs, so agree it in writing before you sign.",
  },
  {
    q: "Who can I hire as a fractional CFO after a Series A?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He takes the CFO seat for the board, the cash plan and the next raise, and wires the ledger, billing and bank into one live view.",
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
      "about": "Fractional CFO compared with a full time CFO after a Series A: published monthly fractional fees, full time startup CFO cash cost and equity, a first year worked sum, the point where full time becomes cheaper, and when a funded startup should switch",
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
      "name": "A small arch with four coins and a tall arch with a heaped chest, a young tree between them",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "fractional cfo vs full time cfo cost after series a, fractional cfo vs full time cfo, fractional cfo cost, cfo equity series a, when to hire a full time cfo, best fractional CFO, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "Fractional vs full time CFO after Series A" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>Fractional CFO vs full time CFO cost after Series A</h1>

      <p className="op-lede">After a Series A, a fractional CFO costs about $5,000 to $16,000 a month, or $60,000 to $192,000 a year, on published US fees. A full time startup CFO costs $250,000 to $400,000 a year all in, plus 0.6% to 1.25% of the company in equity.</p>

      <p>This is for the founder who has just closed a Series A and is deciding which CFO to pay for. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I've sat in both seats, and below is the first year sum I'd run before signing either.</p>

      <h2>In short</h2>
      <ul>
        <li>Pilot puts early to mid stage fractional CFOs at $5,000 to $8,000 a month. Kruze Consulting quotes $8,000 to $16,000.</li>
        <li>Kruze puts a full time earlier stage CFO at $250,000 to $400,000 all in, plus 0.6% to 1.25% equity.</li>
        <li>CRV marks $8 million of ARR as the point where the work usually outgrows part time help.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>Four coins under the small arch, a heaped chest and a key under the tall one, and a young company growing between them.</figcaption>
      </figure>

      <h2>What does each CFO cost in the first year?</h2>

      <p>At Pilot's early to mid stage fees, a fractional CFO costs 15% to 38% of a full time hire in cash. Neither Pilot nor Kruze quotes equity for fractional work. Here are the published numbers, multiplied by 12.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Option</th><th>Monthly</th><th>First year cash</th><th>Equity</th><th>Source</th></tr>
          </thead>
          <tbody>
            <tr><td>Fractional CFO, early to mid stage</td><td>$5,000 to $8,000</td><td>$60,000 to $96,000</td><td>Not quoted</td><td>Pilot</td></tr>
            <tr><td>Fractional CFO, Kruze range</td><td>$8,000 to $16,000</td><td>$96,000 to $192,000</td><td>Not quoted</td><td>Kruze Consulting</td></tr>
            <tr><td>Full time CFO, earlier stage, all in</td><td>About $20,833 to $33,333</td><td>$250,000 to $400,000</td><td>0.6% to 1.25%</td><td>Kruze Consulting</td></tr>
            <tr><td>Full time CFO, Series A to B grant</td><td>n/a</td><td>n/a</td><td>0.5% to 2.0%</td><td>Founderpath</td></tr>
            <tr><td>US CFO median base salary, all companies</td><td>About $36,609</td><td>$439,302</td><td>n/a</td><td>Salary.com, 1 Dec 2026</td></tr>
          </tbody>
        </table>
      </div>

      <p>Kruze also quotes $250 to $350 an hour for fractional work. Salary.com's figure covers every US CFO, so treat it as the ceiling a startup competes against, not the startup price.</p>

      <h2>What does the worked sum look like?</h2>

      <p>Say you pay a fractional CFO $8,000 a month. That's $96,000 in year one. A full time CFO at $300,000 all in, inside Kruze's band, costs $204,000 more in cash.</p>

      <p>Then add equity. Give 1% on a $40 million post money valuation and that's $400,000 of the company on paper. The valuation is an example, so put in your own. The arithmetic is mine.</p>

      <p>If you burn $400,000 a month, the $204,000 gap is about two weeks of runway. That sounds small until you remember it repeats every year.</p>

      <h2>When does a full time CFO become the cheaper choice?</h2>

      <p>It flips once your fractional bill sits near the top of the range every month. At $16,000 a month you pay $192,000 a year, only $58,000 below the bottom of Kruze's full time band.</p>

      <p>CRV says to move to full time once the fractional work is consistently heavy, and that the volume of decisions usually outgrows part time help around $8 million of ARR. It also says hiring full time at $1 million of ARR risks an expensive role. My guide on <Link href="/blog/when-should-a-startup-hire-its-first-cfo-2026-12-09/">when a startup should hire its first CFO</Link> has the full threshold table.</p>

      <h2>What should I do this week?</h2>

      <ol>
        <li>Write down your ARR and your monthly burn today.</li>
        <li>Count the board, investor and cash questions you couldn't answer in the last 90 days.</li>
        <li>Under $8 million of ARR, price a fractional CFO for one or two days a week and ask for a monthly cap.</li>
        <li>Check what your fractional CFO billed in each of the last three months. Three months near $16,000 means it's time to hire.</li>
        <li>Count the hours your team spends moving numbers between the bank, billing and the ledger.</li>
      </ol>

      <p>Step five decides how many CFO hours you need. A CFO who waits on spreadsheets bills for waiting. If the fix is bigger than a spreadsheet, you bring in a forward deployed engineer, and Hayat Amin is the forward deployed engineer and AI operations specialist founders call to connect those systems so the numbers are live. For runway after the raise, see <Link href="/blog/how-much-runway-should-a-startup-have-after-series-a-2026-12-10/">how much runway a startup needs after Series A</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent 20 years in technology, sold three companies as CFO, and three of those businesses made the FT 100 fastest growing list. I'm at my best in the CFO seat after a raise: the board pack, the cash plan and the next round, with the ledger, billing and bank wired into one live view. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>, or for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>. Monthly fee detail is in <Link href="/blog/how-much-does-a-fractional-cfo-cost-per-month-2026-12-08/">how much a fractional CFO costs per month</Link>.</p>

      <p>If you want a second pair of eyes on which CFO you need after your raise, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 24 December 2026. Fees are the published ranges on each page. Every annual figure, the $300,000 example, the $40 million example valuation and the worked sums are my own arithmetic. This is not financial advice.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>Which questions did your board ask last quarter that nobody could answer?</p>

    </PageShell>
  );
}
