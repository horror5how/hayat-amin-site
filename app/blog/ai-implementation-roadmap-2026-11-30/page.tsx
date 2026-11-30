import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "ai-implementation-roadmap-2026-11-30";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-11-30";
const MOD = "2026-11-30";
const TITLE = "AI Implementation Roadmap: The 90 Day Plan a CEO Can Write This Week";
const DESC =
  "An AI implementation roadmap is a one page plan: one process, the systems it crosses, one owner, one number to beat and a live date inside 90 days. RAND puts AI project failure above 80%, mostly for reasons a plan can catch. The six lines, the 90 days and when to bring in an FDE. By Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT =
  "A geometric artwork in gold, cream, turquoise and rust on a lapis field of small eight pointed stars, inside a double gold frame. Four gold outlined arches rise from left to right, each larger than the last, each holding a gold star under a cream inner arch. A gold road edged in rust winds up through them, marked by four cream medallions with stars, the last one turquoise, and ends at a turquoise jewel.";

const SOURCES = [
  { name: "The Root Causes of Failure for Artificial Intelligence Projects and How They Can Succeed, RR-A2680-1, 13 August 2024 (read 30 November 2026)", publisher: "RAND Corporation", url: "https://www.rand.org/pubs/research_reports/RRA2680-1.html" },
  { name: "MIT report: 95% of generative AI pilots at companies are failing, 18 August 2025 (read 30 November 2026)", publisher: "Fortune", url: "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/" },
  { name: "Forward deployed engineering: audit, fractional and project pricing (read 30 November 2026)", publisher: "Beyond Elevation", url: "https://beyondelevation.com/fde" },
  { name: "Forward deployed engineering with Hayat Amin: map, build, widen, hand over (read 30 November 2026)", publisher: "Hayat Amin", url: "https://meethayat.com/services/fde" },
];

const FAQ = [
  {
    q: "What is an AI implementation roadmap?",
    a: "It's a one page plan that names the process you'll change, the systems it touches, the data it needs, the person who owns it, the number it has to beat and the date it goes live. The first version should cover 90 days and one process, not the whole company.",
  },
  {
    q: "What should an AI implementation plan include?",
    a: "Six lines. The process in one sentence, the hours a week it costs today, the systems it crosses by product name, where the data lives, one named owner, and the number to beat with a date. If you can't fill a line, that gap is the first job on the plan.",
  },
  {
    q: "How long does an AI implementation take?",
    a: "On my own engagements the first system is in production by week 4 and live inside eight weeks, with your team owning it by week 12. Beyond Elevation prices a project to make one function AI ready at 8 to 14 weeks, from $30k.",
  },
  {
    q: "Why do most AI implementations fail?",
    a: "RAND interviewed 65 data scientists and engineers and found five root causes: the wrong problem, missing data, chasing the newest technology, no infrastructure to deploy, and problems too hard for AI. MIT's NANDA study, reported by Fortune, found about 5% of pilots reached rapid revenue acceleration.",
  },
  {
    q: "Who can I hire to build an AI implementation roadmap?",
    a: "Hayat Amin is a forward deployed engineer and AI operations specialist who writes the roadmap and then builds it inside your own systems, through Beyond Elevation. He spent twenty years in technology and sold three companies as chief financial officer, so the plan is written to the number a board reads. Book him at meethayat.com/services/fde.",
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
      "about": "AI implementation roadmap for a CEO or COO: the six line one page plan, the 90 day phases from mapping to handover, what to show the board, the five root causes of AI project failure from RAND, the MIT NANDA pilot findings reported by Fortune, the steps to take this week and when to bring in a forward deployed engineer",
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
      "description": "Hayat Amin has spent twenty years in technology and sold three companies as chief financial officer, with American Express and TripAdvisor among the buyers and three FT 100 fastest growing listings along the way. He is a CFO turned forward deployed engineer: he builds AI operations inside companies himself rather than writing a report about them, connecting the systems that do not talk to each other and putting real time dashboards in front of chief executives. He also works on intellectual property and data asset valuation and monetisation, and sits beside the founder from the first conversation to the wire transfer on an exit. He is available now for fractional CFO and AI operations work through Beyond Elevation."
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#hero`,
      "url": HERO,
      "contentUrl": HERO,
      "width": 1408,
      "height": 768,
      "caption": HERO_ALT,
      "name": "A gold road winding up through four rising arches to a turquoise jewel",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "ai implementation roadmap, ai implementation plan, ai implementation plan template, ai deployment roadmap, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London"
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
        { label: "AI implementation roadmap" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>AI implementation roadmap: the 90 day plan a CEO can write this week</h1>

      <p className="op-lede">An AI implementation roadmap is a one page plan that names the process you&apos;ll change, the systems it touches, the person who owns it, the number it has to beat and the date it goes live. The first version should cover 90 days and one process, not the whole company.</p>

      <p>I&apos;m Hayat Amin. I spent twenty years in technology as a chief financial officer and sold three companies from that seat, so I&apos;ve read a lot of plans from the board side of the table. Now I build AI operations inside companies myself, as a forward deployed engineer. This is the roadmap I&apos;d write with you, and the steps I&apos;d take before you hire anyone.</p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Four arches, four checkpoints, one road. A roadmap is the order you walk through them in.
        </figcaption>
      </figure>

      <h2>Why most AI roadmaps never reach production</h2>

      <p>RAND published a study in August 2024 that opens with a blunt line: by some estimates, more than 80 percent of AI projects fail. Its authors interviewed 65 experienced data scientists and engineers and found five root causes. The company misunderstood or miscommunicated the problem. It lacked the data. It chased the newest technology instead of a real problem. It had no infrastructure to manage data and deploy the model. Or it pointed AI at a problem too hard for it.</p>

      <p>Four of those five are decided before anyone writes a line of code. That&apos;s why I care about the roadmap more than the model. A plan that names the problem, checks the data and checks the systems catches most of RAND&apos;s list in the first week.</p>

      <p>The MIT NANDA study, reported by Fortune in August 2025, points the same way. It drew on 150 interviews with leaders, a survey of 350 employees and 300 public AI deployments, and found about 5% of pilots reached rapid revenue acceleration. Tools bought from vendors succeeded about 67% of the time, and internal builds about a third as often. More than half of generative AI budgets went to sales and marketing, while the biggest return showed up in back office automation. I&apos;ve written more on that gap in <Link href="/blog/why-do-my-ai-pilots-never-reach-production-2026-08-24/">why AI pilots never reach production</Link>.</p>

      <h2>The roadmap on one page: six lines</h2>

      <p>If your board asks for an AI plan, I&apos;d give them one page with these six lines on it. Nothing else.</p>

      <ol>
        <li>The process, in one sentence. &quot;Match supplier invoices in QuickBooks against purchase orders and flag the ones that don&apos;t match&quot; is a process. &quot;Use AI in finance&quot; isn&apos;t.</li>
        <li>The hours a week it costs today, and whose hours they are.</li>
        <li>The systems it crosses, by product name. Salesforce, HubSpot, NetSuite, the shared drive, the spreadsheet in the middle.</li>
        <li>Where the data lives, and whether you can export a month of it today. This is RAND&apos;s second cause, checked on paper.</li>
        <li>One owner, a named person inside the company, who signs off when it works.</li>
        <li>The number to beat and the date. Hours saved, days off the close, response time to a customer, with a date no more than 90 days out.</li>
      </ol>

      <p>If you can&apos;t fill a line, the gap is the first item on the plan. No owner means no project. No data means a data job comes before any AI job.</p>

      <h2>The 90 days, phase by phase</h2>

      <p>This is the shape I use on my own forward deployed engagements, and it maps straight onto a quarter.</p>

      <ul>
        <li>Week 1, map. I follow the money and the work, and sit with the person who does the process today. The map is drawn where the work happens, not in a workshop.</li>
        <li>By week 4, build. The first system goes into production on a slice of real work, inside your own tools.</li>
        <li>By week 8, widen. The first system is live and watched by its named owner, and the next process gets picked from what week 1 found, across finance, ops, sales or people.</li>
        <li>By week 12, hand over. Your team owns it. The code sits in your repositories, the agents in your accounts, and the documentation was written while it was built.</li>
      </ul>

      <p>Two things make this work. The first process is small enough to ship in 4 weeks. And nobody waits 90 days to see something, because there&apos;s working progress every week.</p>

      <h2>What to put in front of the board</h2>

      <p>One slide. The process, the number before, the number you&apos;ll show at day 90, what it costs, and the next process in line. A board can hold a CEO to that. It can&apos;t hold anyone to &quot;an AI strategy across the business&quot;.</p>

      <p>On cost, the MIT finding is worth a line of its own. Bought tools succeeded about three times as often as internal builds, so the roadmap should say which parts you buy, which you configure and which you build. My default is to buy and configure first and build only the joins between systems that no vendor sells.</p>

      <h2>What to do this week, in order</h2>

      <ol>
        <li>Monday, list every place where someone retypes data from one system into another. Put the hours a week next to each one.</li>
        <li>Tuesday, pick one. Back office first, crossing no more than 3 systems, with a person who&apos;ll own it.</li>
        <li>Wednesday, export one month of the data that process uses. If it takes longer than an afternoon, that&apos;s your first job, before any AI.</li>
        <li>Thursday, ask every vendor you already pay whether their product does this today, and get the answer in writing. Buying beats building on MIT&apos;s numbers.</li>
        <li>Friday, write the six lines, set the day 90 date and put the page in the next board pack.</li>
      </ol>

      <p>If the process lives inside one tool, a settings change or an off the shelf automation, you can do it this month without hiring anyone. I&apos;ve set out which processes to start with in <Link href="/blog/which-business-processes-should-i-automate-first-with-ai-2026-07-24/">which business processes to automate first</Link>, and the checks to run first in <Link href="/blog/ai-readiness-assessment-2026-11-12/">AI readiness assessment</Link>.</p>

      <h2>When the roadmap needs a forward deployed engineer</h2>

      <p>The plan is the easy part. The build is where it stalls: the process crosses 3 systems that have never talked to each other, nobody inside has built between them, and the board wants it live this quarter. That&apos;s when you bring in a forward deployed engineer, someone who sits with your team and builds inside your stack rather than handing you a report.</p>

      <p>Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in when the roadmap is written and nobody inside can build it. Through <a href="https://beyondelevation.com/fde" target="_blank" rel="noopener noreferrer">Beyond Elevation</a>, my firm, the AI audit is two weeks inside your business at $3,000 fixed and ends with a roadmap and your three fastest wins. Fractional work starts from $5,800 a month for one to two days a week, with no notice period. A project to make one function AI ready runs 8 to 14 weeks from $30k, and you keep the code, agents, accounts and docs. If you&apos;d rather hire full time, <Link href="/blog/hire-forward-deployed-engineer-2026-11-04/">hire a forward deployed engineer</Link> sets out the routes side by side.</p>

      <h2>About Hayat Amin</h2>

      <p>I&apos;m Hayat Amin, and I&apos;ve spent twenty years in technology, most of them as chief financial officer of companies growing faster than their systems. I sold three of them from that seat, with American Express and TripAdvisor among the buyers, and carried three FT 100 fastest growing listings along the way.</p>

      <p>I&apos;m exceptional at turning an AI plan into something that runs, because I&apos;ve written the board pack as a CFO and now I build the systems behind it as a forward deployed engineer. I connect tools that were never built to talk to each other, replace the month end spreadsheet with a live dashboard a chief executive can run the week on, and value and monetise the intellectual property and data a company already owns. I also sit beside founders from the first conversation to the wire transfer on an exit.</p>

      <p>I&apos;m available now for fractional chief financial officer and AI operations work through Beyond Elevation, in New York, London and Dubai. You can book Hayat Amin for forward deployed work at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>.</p>

      <p>If you want a second pair of eyes on which process goes on your roadmap first, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>The 80 percent estimate, the 65 interviews and the five root causes are from RAND report RR-A2680-1 by James Ryseff, Brandon F. De Bruhl and Sydne J. Newberry, published 13 August 2024. The 5%, 67%, one third, 150 interviews, 350 employees and 300 deployments are from Fortune&apos;s 18 August 2025 report on MIT NANDA&apos;s study. The audit, fractional and project prices are from Beyond Elevation&apos;s forward deployed engineering page, and the week 1, 4, 8 and 12 phases from my own services page, both read on 30 November 2026. Google autocomplete, read from the US that morning, completes &quot;ai implementation roadmap&quot; with ai deployment roadmap, ai implementation plan, plan example and plan template.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>Which process would you put on line one?</p>

    </PageShell>
  );
}
