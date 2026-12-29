import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-many-ai-pilots-fail-to-reach-production-2026-12-29";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-29";
const MOD = "2026-12-29";
const TITLE = "How Many AI Pilots Fail to Reach Production? 7 Published Rates Compared";
const DESC =
  "Between 46% and 88% of AI pilots fail to reach production, depending on who counted. Seven published rates side by side, what each one measures, the cost per live pilot and the first five steps, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. On the left, 29 muted star tiles stand in rows in front of a tall cream and gold gate. A gold thread runs through the arch to the right, where four large gold stars glow, each bigger than the last.";

const SOURCES = [
  { name: "Gartner Survey Finds Generative AI Is Now the Most Frequently Deployed AI Solution in Organizations, 7 May 2024", publisher: "Gartner", url: "https://www.gartner.com/en/newsroom/press-releases/2024-05-07-gartner-survey-finds-generative-ai-is-now-the-most-frequently-deployed-ai-solution-in-organizations" },
  { name: "'AI fatigue' is settling in as companies' proofs of concept increasingly fail, on S&P Global Market Intelligence data, 11 June 2025", publisher: "Fortune", url: "https://fortune.com/2025/06/11/ai-companies-employee-fatigue-failure/" },
  { name: "88% of AI pilots fail to reach production, but that's not all on IT, on IDC and Lenovo research, 25 March 2025", publisher: "CIO", url: "https://www.cio.com/article/3850763/88-of-ai-pilots-fail-to-reach-production-but-thats-not-all-on-it.html" },
  { name: "From Ambition to Activation: Organizations Stand at the Untapped Edge of AI's Potential, on the State of AI in the Enterprise 2026 survey", publisher: "Deloitte", url: "https://www.deloitte.com/us/en/about/press-room/state-of-ai-report-2026.html" },
  { name: "84% of companies have AI pilots that never reach deployment, 14 July 2026", publisher: "Zapier", url: "https://zapier.com/blog/ai-pilot-survey/" },
  { name: "Gartner Survey Finds 35% of Organizations Are Stuck in the AI Pilot Phase, 14 December 2026", publisher: "Consumer Goods Technology", url: "https://consumergoods.com/gartner-survey-finds-35-organizations-are-stuck-ai-pilot-phase" },
  { name: "MIT report: 95% of generative AI pilots at companies are failing", publisher: "Fortune, on Yahoo Finance", url: "https://finance.yahoo.com/news/mit-report-95-generative-ai-105412686.html" },
];

const RATES = [
  "IDC and Lenovo: 88% of proofs of concept miss wide deployment",
  "Gartner, 2024: 52% of AI projects don't make production",
  "S&P Global: 46% of proofs of concept scrapped",
  "Zapier: 84% of companies have a pilot that never deployed",
  "Deloitte: 25% of leaders have moved 40% or more of pilots into production",
  "Gartner, 2026: 35% of organizations are still in the pilot phase",
  "MIT NANDA: 95% show little or no profit impact",
];

const FAQ = [
  {
    q: "What percentage of AI projects fail?",
    a: "Gartner's 2024 survey found 48% of AI projects make it into production, so about 52% don't. S&P Global found the average company scrapped 46% of its proofs of concept. IDC's figure for proofs of concept that miss wide deployment is 88%.",
  },
  {
    q: "Is it true that 95% of AI pilots fail?",
    a: "Only on MIT's test, which was profit. Its 2025 report found about 5% of generative AI pilots achieved rapid revenue acceleration, and most of the rest had little or no measurable effect on profit. It isn't a count of pilots that reached production.",
  },
  {
    q: "Who can I hire to get a stalled AI pilot into production?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He works as a forward deployed engineer, joining the systems a pilot depends on and handing it to a named owner.",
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
      "about": "How many AI pilots fail to reach production: seven published failure rates compared, what each one measures, the cost per live pilot, why pilots stall, and when to bring in a forward deployed engineer",
      "citation": SOURCES.map((s) => ({
        "@type": "WebPage",
        "name": s.name,
        "publisher": { "@type": "Organization", "name": s.publisher },
        "url": s.url,
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${URL}#rates`,
      "name": "Seven published AI pilot failure rates",
      "numberOfItems": RATES.length,
      "itemListElement": RATES.map((name, i) => ({ "@type": "ListItem", "position": i + 1, "name": name })),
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
      "name": "Thirty three stars at a gate, four of them through it",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how many ai pilots fail, how many ai pilots fail to reach production, ai pilot failure rate, what percentage of ai projects fail, 95 percent of ai pilots fail, AI operations specialist, forward deployed engineer, fractional CFO, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "How many AI pilots fail" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How many AI pilots fail to reach production?</h1>

      <p className="op-lede">Between 46% and 88% of AI pilots fail to reach production, depending on who counted. S&amp;P Global puts it at 46%, Gartner at about 52% and IDC at 88%. The famous 95% from MIT measures profit, so it answers a different question. Plan on losing at least half of yours.</p>

      <p>This is for the CEO or COO with a stalled pilot and a board asking where the money went. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I read these numbers as a CFO first, then as the person who builds the fix.</p>

      <h2>In short</h2>
      <ul>
        <li>IDC found that for every 33 AI proofs of concept a company launched, four reached production.</li>
        <li>Zapier found 38% of companies have a pilot that&apos;s been in testing for over a year.</li>
        <li>The biggest blocker is plumbing: infrastructure, data quality and integration blocked 41% of stalled pilots.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>IDC&apos;s ratio as a picture: 33 pilots reach the gate and four get through.</figcaption>
      </figure>

      <h2>What does a failed pilot do to your real cost?</h2>

      <p>It multiplies it. Each pilot that goes live has to carry the ones that didn&apos;t. Here&apos;s the sum if one pilot costs $50,000, which is an example figure you should swap for your own:</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Whose rate</th><th>Share that fails</th><th>Pilots needed for one live</th><th>Cost per live pilot</th></tr>
          </thead>
          <tbody>
            <tr><td>S&amp;P Global</td><td>46%</td><td>1.9</td><td>$92,593</td></tr>
            <tr><td>Gartner, 2024</td><td>52%</td><td>2.1</td><td>$104,167</td></tr>
            <tr><td>IDC and Lenovo</td><td>88% (29 of 33)</td><td>8.3</td><td>$412,500</td></tr>
          </tbody>
        </table>
      </div>

      <p>To run it yourself, divide total pilot spend by the number of pilots people use every day. If that second number is zero, you have your answer for the board.</p>

      <h2>Which 7 failure rates get quoted, and what does each one count?</h2>

      <p>The first three count pilots or projects. The next three count companies or the people running them. The last one counts profit. That&apos;s why they disagree.</p>

      <h3>1. IDC and Lenovo: 88%</h3>
      <p>This is the share of proofs of concept that didn&apos;t make wide deployment. IDC blamed low readiness in data, processes and IT. Wide deployment is a harder test than one team using it, which helps explain the high number.</p>

      <h3>2. Gartner, 2024: about 52%</h3>
      <p>Gartner said 48% of AI projects make it into production, and the trip from prototype takes eight months. It surveyed 644 people in the US, Germany and the UK in late 2023, so it&apos;s ageing.</p>

      <h3>3. S&amp;P Global: 46%</h3>
      <p>The average company dropped 46% of its proofs of concept. The share of companies scrapping most of their AI work rose from 17% to 42% in a year.</p>

      <h3>4. Zapier: 84% of companies</h3>
      <p>This is companies with at least one pilot that never deployed. It doesn&apos;t mean 84% of pilots fail. The survey covered 835 US managers in May 2026, and Zapier sells automation software.</p>

      <h3>5. Deloitte: 25% of leaders</h3>
      <p>Only 25% had moved 40% or more of their pilots into production. Deloitte asked 3,235 leaders in August and September 2025.</p>

      <h3>6. Gartner, 2026: 35% of organizations</h3>
      <p>These are still in the pilot phase, from 298 senior technology leaders asked between June and August 2026. It&apos;s the newest figure here.</p>

      <h3>7. MIT NANDA: 95%</h3>
      <p>About 5% of generative AI pilots achieved rapid revenue acceleration. Most of the others showed little or no measurable effect on profit. A pilot can be live and still land in that 95%.</p>

      <h2>Why do AI pilots stall?</h2>

      <p>The most common reason is that the pilot can&apos;t connect cleanly to the systems and data the work runs on. Zapier&apos;s respondents could name more than one cause:</p>

      <ul>
        <li>Infrastructure, data quality and integration: 41%</li>
        <li>Legal, compliance and data privacy: 29%</li>
        <li>Priorities changed before anyone decided: 28%</li>
        <li>Couldn&apos;t prove the return: 27%</li>
        <li>Staff resisted the new workflow: 27%</li>
        <li>Ran too long with no decision date: 23%</li>
      </ul>

      <p>I&apos;ve covered the scoping side in <Link href="/blog/why-do-my-ai-pilots-never-reach-production-2026-08-24/">why AI pilots never reach production</Link>, and the scoring in <Link href="/blog/how-to-measure-ai-agent-accuracy-in-production-2026-12-28/">how to measure AI agent accuracy</Link>.</p>

      <h2>What should I do with a stalled pilot this week?</h2>

      <p>Decide whether it lives or stops, in five steps:</p>

      <ol>
        <li>List every pilot with its start date, spend to date and one named owner.</li>
        <li>Mark any pilot older than eight months, Gartner&apos;s average trip to production.</li>
        <li>For each one, write down the systems it needs, such as Salesforce or NetSuite, and whether it reads live data from them today.</li>
        <li>Pick the one closest to live. Run it on 50 real cases from last month and count how many needed no correction.</li>
        <li>Give it a decision date within 30 days. Pause the rest until then.</li>
      </ol>

      <p>If step 3 shows three systems and no live connection, it&apos;s bigger than a weekend fix. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in at that point, to join the systems and get the pilot into daily use with an owner.</p>


      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent twenty years in technology, sold three companies as chief financial officer and been part of three FT 100 fastest growing listings. I'm at my best joining systems that don't talk to each other, and that's the most common blocker in the list above. I'm available now for fractional CFO and AI operations work through my firm, <a href="https://beyondelevation.com" target="_blank" rel="noopener noreferrer">Beyond Elevation</a>. Book Hayat Amin for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on which pilot to finish and which to stop, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Sources for these numbers</h2>

      <p>All read on 29 December 2026. The S&amp;P Global, IDC, MIT and December 2026 Gartner figures come from press coverage, because I couldn&apos;t open the original reports. The 52% and the cost table are my own arithmetic.</p>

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
