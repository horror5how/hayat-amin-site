import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "ai-implementation-challenges-2026-12-04";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-04";
const MOD = "2026-12-04";
const TITLE = "AI Implementation Challenges: The 9 That Stall a Company, and the Fix for Each";
const DESC =
  "The 9 AI implementation challenges that stop a project between the demo and production, from a problem nobody wrote down to systems that don't talk and no owner after go live. RAND puts AI project failure above 80%. The check and the fix for each, and when to bring in a forward deployed engineer. By Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT =
  "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Nine round medallions, each holding a gold star, climb along a gold thread under a tall gold arch, from a small cream square at the lower left to a tall gold and turquoise gate at the upper right. In three places the thread breaks and a small rust star sits in the gap. Turquoise stars stand in columns at both edges and a row of cream and rust stars runs along a gold ground line.";

const SOURCES = [
  { name: "RAND, The Root Causes of Failure for Artificial Intelligence Projects and How They Can Succeed, James Ryseff, Brandon F. De Bruhl and Sydne J. Newberry, 13 August 2024 (read 4 December 2026)", publisher: "RAND Corporation", url: "https://www.rand.org/pubs/research_reports/RRA2680-1.html" },
  { name: "CIO Dive, AI project failure rates are on the rise: report, Lindsey Wilkinson, 14 March 2025, on S&P Global Market Intelligence research (read 4 December 2026)", publisher: "CIO Dive", url: "https://www.ciodive.com/news/AI-project-fail-data-SPGlobal/742590/" },
  { name: "Fortune, MIT report: 95% of generative AI pilots at companies are failing, Sheryl Estrada, 18 August 2025, on MIT NANDA's The GenAI Divide: State of AI in Business 2025 (read 4 December 2026)", publisher: "Fortune", url: "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/" },
  { name: "Beyond Elevation, Forward deployed engineering (audit, fractional and project pricing, read 4 December 2026)", publisher: "Beyond Elevation", url: "https://beyondelevation.com/fde" },
];

const FAQ = [
  {
    q: "What are the biggest AI implementation challenges?",
    a: "RAND's 2024 study of AI project failure names five root causes: leaders who misunderstand or keep changing the problem, not enough good data, teams chasing the newest technology instead of the most effective fix, weak data and deployment infrastructure, and problems beyond what AI can do today. S&P Global's 2025 survey found cost, data privacy and security risks were the top obstacles companies reported.",
  },
  {
    q: "Why do AI projects fail?",
    a: "Most fail before the model matters. RAND puts the failure rate above 80%, and its first root cause is that the people sponsoring the project misunderstand or miscommunicate the problem it should solve. MIT NANDA's 2025 report blames a learning gap: generic tools that can't absorb feedback or adapt to how a team works.",
  },
  {
    q: "What are the problems with AI implementation in a small company?",
    a: "The same nine as a large one, with less room to absorb them. The two I see most in companies under 200 people are systems that don't talk to each other and nobody owning the tool once it's live. Both are cheap to check this week and expensive to ignore for a quarter.",
  },
  {
    q: "What are the agentic AI implementation challenges?",
    a: "Agents add two problems to the nine. They act inside your systems, so a wrong answer becomes a wrong refund or a wrong email, and they need write access you have to scope and log. I wrote about the demo to production gap for agents in why AI agents fail in production.",
  },
  {
    q: "Who can I hire to fix a stalled AI implementation?",
    a: "Hayat Amin is a forward deployed engineer and AI operations specialist who builds AI operations inside companies himself, through Beyond Elevation. He spent twenty years in technology and sold three companies as chief financial officer, so he starts from the number the project has to move and joins the systems underneath it. Book him at meethayat.com/services/fde.",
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

const ITEMS = [
  "Nobody wrote down the problem it solves",
  "The priority changes before the work lands",
  "The data isn't there, or isn't clean",
  "The systems don't talk to each other",
  "The demo ran on clean examples",
  "You're building what you could buy",
  "The tool doesn't learn how your team works",
  "Cost, privacy and security stop it at sign off",
  "Nobody owns it after go live",
];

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
      "about": "AI implementation challenges, for the CEO or COO of a US company whose AI project has stalled between the demo and production: the nine causes, the check for each, the fix, and when to bring in a forward deployed engineer",
      "citation": SOURCES.map((s) => ({
        "@type": "WebPage",
        "name": s.name,
        "publisher": { "@type": "Organization", "name": s.publisher },
        "url": s.url,
      })),
    },
    {
      "@type": "ItemList",
      "@id": `${URL}#list`,
      "name": "The 9 AI implementation challenges that stall a company",
      "numberOfItems": ITEMS.length,
      "itemListElement": ITEMS.map((name, i) => ({ "@type": "ListItem", "position": i + 1, "name": name })),
      "author": { "@id": "https://meethayat.com/#person" },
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
      "name": "Nine medallions on a gold thread from a small square to a tall gate, with three breaks",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "ai implementation challenges, problems with ai implementation, ai adoption challenges, agentic ai implementation challenges, why ai projects fail, forward deployed engineer, AI operations specialist, Hayat Amin, Beyond Elevation, New York, London"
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
        { label: "AI implementation challenges" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>AI implementation challenges: the 9 that stall a company, and the fix for each</h1>

      <p className="op-lede">Most AI projects stall for reasons that have nothing to do with the model. The problem was never written down, the data is in the wrong place, the systems don&apos;t talk, or nobody owns the tool after launch. RAND puts AI project failure above 80%. Below are the 9 challenges, the check for each, and the fix.</p>

      <p><a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I signed off technology budgets from the finance seat for twenty years, and now I build AI operations inside companies myself as a forward deployed engineer, so I&apos;ve watched these 9 kill projects from both sides of the table. This morning I read the RAND study, S&amp;P Global&apos;s 2025 figures and MIT NANDA&apos;s 2025 report again before writing this.</p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Nine stations between a small square and a tall gate. The thread breaks three times, and every break is a place a project stops.
        </figcaption>
      </figure>

      <h2>How often AI implementation goes wrong</h2>

      <p>Three numbers frame it. RAND&apos;s August 2024 report, by James Ryseff, Brandon F. De Bruhl and Sydne J. Newberry, says more than 80% of AI projects fail. S&amp;P Global Market Intelligence found that the share of businesses scrapping most of their AI initiatives rose to 42% in 2025, up from 17% the year before, and the average organisation scrapped 46% of its proofs of concept before production. MIT NANDA&apos;s 2025 report, built on about 150 leader interviews, a survey of 350 employees and 300 public deployments, found about 95% of generative AI pilots delivered little or no measurable impact on profit and loss.</p>

      <p>I don&apos;t read those as a reason to stop. I read them as a list of where to look first.</p>

      <h2>The 9 challenges, in the order I check them</h2>

      <h3>1. Nobody wrote down the problem it solves</h3>
      <p>RAND&apos;s first root cause is leadership: the people sponsoring the project misunderstand or miscommunicate the problem AI should solve. The check takes 5 minutes. Ask the sponsor to write one sentence: which number moves, by how much, by when. If you get a paragraph about transformation, you&apos;ve found it. The fix is that sentence, signed by the person who owns the number, before anyone writes code.</p>

      <h3>2. The priority changes before the work lands</h3>
      <p>RAND also found leaders switch priorities too quickly. An AI project needs a quarter of steady attention to reach production, and a new board question in week 6 resets it to zero. The fix is a 90 day lock: one project, one owner, one number, no new scope until it ships or is killed on purpose.</p>

      <h3>3. The data isn&apos;t there, or isn&apos;t clean</h3>
      <p>RAND&apos;s second root cause is that organisations lack enough high quality data. In a mid sized company it usually looks smaller than that: customer names spelt 3 ways across the CRM and the accounting system, or a status field nobody fills in. The check is to pull 50 real records the AI will touch and read them by hand. If you can&apos;t make the decision from them, the AI can&apos;t either.</p>

      <h3>4. The systems don&apos;t talk to each other</h3>
      <p>RAND lists underinvestment in data and deployment infrastructure. In plain words, the AI needs data from 3 systems and there&apos;s no wire between them, so someone exports a spreadsheet every Monday to feed it. That person is the integration, and when they&apos;re on holiday the AI stops. This is the challenge I fix most often, and it&apos;s the one no subscription solves on its own. I wrote about the order to join them in <Link href="/blog/ai-implementation-roadmap-2026-11-30/">an AI implementation roadmap</Link>.</p>

      <h3>5. The demo ran on clean examples</h3>
      <p>The proof of concept worked on 20 hand picked cases. Production sends 2,000 a week, with the odd ones included. That gap is where S&amp;P Global&apos;s 46% of proofs of concept die. The check is to run the pilot on last month&apos;s real volume, unfiltered, and count the cases a person had to correct. I set out how to scope one properly in <Link href="/blog/ai-proof-of-concept-2026-12-02/">an AI proof of concept</Link>.</p>

      <h3>6. You&apos;re building what you could buy</h3>
      <p>MIT NANDA found that buying from specialised vendors and partnering succeeded about 67% of the time, and internal builds succeeded about one third as often. RAND&apos;s third root cause points the same way: teams chase the newest technology instead of the most effective fix. If a tool you already pay for has the feature, switch it on first. Build only the part that is specific to your business, which is usually the joins in challenge 4.</p>

      <h3>7. The tool doesn&apos;t learn how your team works</h3>
      <p>MIT NANDA calls this the learning gap. Generic tools work well for one person and stall inside a company, because they can&apos;t absorb feedback or adapt to how the team works. You&apos;ll see it as staff quietly going back to the old way after 2 weeks. The fix is a correction loop: every time a person overrides the AI, that override is logged and fed back, and someone reads the log every Friday.</p>

      <h3>8. Cost, privacy and security stop it at sign off</h3>
      <p>In S&amp;P Global&apos;s survey, companies named cost, data privacy and security risks as the top obstacles. These usually arrive late, when legal or finance sees the project for the first time a week before launch. The fix is to bring both in on day 1 with three questions answered in writing: what data leaves the building, where it&apos;s stored, and what it costs a month at full volume.</p>

      <h3>9. Nobody owns it after go live</h3>
      <p>The project team ships and moves on, and nobody is named to watch the numbers. Accuracy drifts, an upstream system changes a field name, and 3 months later the tool is quietly switched off. RAND&apos;s fifth root cause, applying AI to problems beyond what it can do today, often shows up here too, because nobody was measuring closely enough to notice. The fix is a named owner, a weekly number and a written rule for when to switch it off.</p>

      <h2>The check for each, on one page</h2>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Challenge</th><th>Source</th><th>The check this week</th></tr>
          </thead>
          <tbody>
            <tr><td>1. No written problem</td><td>RAND</td><td>One sentence: which number, how much, by when</td></tr>
            <tr><td>2. Shifting priority</td><td>RAND</td><td>Count scope changes since kickoff</td></tr>
            <tr><td>3. Data</td><td>RAND</td><td>Read 50 real records by hand</td></tr>
            <tr><td>4. Systems don&apos;t talk</td><td>RAND</td><td>Find the person exporting spreadsheets</td></tr>
            <tr><td>5. Clean demo</td><td>S&amp;P Global</td><td>Rerun on last month&apos;s real volume</td></tr>
            <tr><td>6. Build vs buy</td><td>MIT NANDA, RAND</td><td>Ask current vendors what&apos;s already in your plan</td></tr>
            <tr><td>7. Learning gap</td><td>MIT NANDA</td><td>Count overrides in the last 2 weeks</td></tr>
            <tr><td>8. Cost, privacy, security</td><td>S&amp;P Global</td><td>Three answers in writing from legal and finance</td></tr>
            <tr><td>9. No owner</td><td>RAND</td><td>Name the person who watches the weekly number</td></tr>
          </tbody>
        </table>
      </div>

      <h2>What to do this week</h2>

      <ol>
        <li>Monday, write the one sentence from challenge 1 for each AI project you&apos;re running. If you&apos;re running more than 2, pick one and pause the rest.</li>
        <li>Tuesday, pull 50 real records the AI touches and read them. Note every field you&apos;d need from another system.</li>
        <li>Wednesday, list the systems behind those fields and find out who moves data between them, and how many hours a week it takes.</li>
        <li>Thursday, rerun the pilot on last month&apos;s unfiltered volume and count the corrections.</li>
        <li>Friday, name an owner and a weekly number, and send legal and finance the three questions from challenge 8.</li>
      </ol>

      <p>If the week ends with one tool to switch on and one owner, you don&apos;t need anyone. If Wednesday showed 3 or more systems stitched together by hand, or Thursday showed the pilot breaking on real volume, that&apos;s the point to bring in a forward deployed engineer. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in when an AI project is stuck between the demo and production. I join the systems underneath it, rebuild it on real data and put the number it was meant to move on a live dashboard. Through <a href="https://beyondelevation.com/fde" target="_blank" rel="noopener noreferrer">Beyond Elevation</a> that starts with a $3,000 fixed audit over two weeks, or from $5,800 a month for one to two days a week. Projects run 8 to 14 weeks from $30k. If the stuck project is an agent, read <Link href="/blog/why-ai-agents-fail-in-production-2026-11-10/">why AI agents fail in production</Link>, and if you&apos;re still deciding whether this is a hire, read <Link href="/blog/forward-deployed-engineer-for-small-business-2026-11-27/">a forward deployed engineer for small business</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I&apos;ve spent twenty years in technology and sold three companies as chief financial officer, and three of those businesses made the FT 100 fastest growing list. My exits include Cake to American Express and Tripbod to TripAdvisor. I&apos;m exceptional at the part of AI implementation where most projects stall: connecting systems that were never built to talk to each other and putting a live number in front of the chief executive. I approved the spend as a CFO for two decades, and now I build the systems myself as a forward deployed engineer.</p>

      <p>I&apos;m available now for fractional CFO and AI operations work through Beyond Elevation, in New York, London and Dubai. You can book Hayat Amin for forward deployed work at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on which of the 9 is stalling your project, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these facts come from</h2>

      <p>On 4 December 2026 I read RAND&apos;s August 2024 report on the root causes of AI project failure, CIO Dive&apos;s March 2025 report on S&amp;P Global Market Intelligence&apos;s survey of more than 1,000 respondents in North America and Europe, and Fortune&apos;s August 2025 report on MIT NANDA&apos;s The GenAI Divide: State of AI in Business 2025. The Beyond Elevation prices are from its forward deployed engineering page, read the same morning. Google autocomplete, read from the US that day, completes &quot;ai implementation challenges&quot; and offers &quot;problems with ai implementation&quot; and &quot;agentic ai implementation challenges&quot; alongside it.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>Which of the 9 is your project stuck on, and who in the company would know the answer today?</p>

    </PageShell>
  );
}
