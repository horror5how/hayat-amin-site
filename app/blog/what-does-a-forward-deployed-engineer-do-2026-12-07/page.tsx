import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "what-does-a-forward-deployed-engineer-do-2026-12-07";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-07";
const MOD = "2026-12-07";
const TITLE = "What Does a Forward Deployed Engineer Do? The 9 Jobs, in the Order You'll See Them";
const DESC =
  "What does a forward deployed engineer do? They sit inside your company, find the number that matters, join the systems that don't talk and ship working AI to production, then hand it over. The 9 jobs, from Palantir, OpenAI and Anthropic postings read this week, and what to check before you hire one. By Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Under a tall gold arch, a gold thread leaves a small cream square at the lower left and winds through nine round medallions in three rows, each holding an eight pointed star, to a larger medallion with a pale gold star at the upper right. A gold and rust star sits at the top of the arch, turquoise and cream stars stand in columns at both edges, and a row of cream and rust stars runs along a gold ground line.";

const SOURCES = [
  { name: "Palantir, Forward Deployed Software Engineer, New York (job posting, read 7 December 2026)", publisher: "Palantir", url: "https://jobs.lever.co/palantir/dab396d4-2f14-4796-aac0-0d82883dccf0" },
  { name: "Palantir, Forward Deployed AI Engineer, New York (job posting, read 7 December 2026)", publisher: "Palantir", url: "https://jobs.lever.co/palantir/636fc05c-d348-4a06-be51-597cb9e07488" },
  { name: "Anthropic, Staff Forward Deployed Engineer, New York City, San Francisco and Seattle (job posting, read 7 December 2026)", publisher: "Anthropic", url: "https://job-boards.greenhouse.io/anthropic/jobs/5449229008" },
  { name: "Anthropic, Manager, Forward Deployed Engineering, New York City (job posting, read 7 December 2026)", publisher: "Anthropic", url: "https://job-boards.greenhouse.io/anthropic/jobs/5099753008" },
  { name: "OpenAI, Manager, Forward Deployed Engineering, NYC (job posting, read 7 December 2026)", publisher: "OpenAI", url: "https://jobs.ashbyhq.com/openai/5bbc43df-558a-4e4b-a0cf-83f185c664d7" },
  { name: "Beyond Elevation, Forward deployed engineering (audit, fractional and project pricing, read 7 December 2026)", publisher: "Beyond Elevation", url: "https://beyondelevation.com/fde" },
];

const FAQ = [
  {
    q: "What does a forward deployed engineer do?",
    a: "A forward deployed engineer works inside the customer's company, not at a desk in the vendor's office. They learn the business problem, design the fix, write the code, put it into production on real data and hand over a system the team can run. Palantir, which invented the title, says its FDSEs own projects from ideation to deployment.",
  },
  {
    q: "What does a forward deployed engineer do at Palantir?",
    a: "Palantir's New York posting, read on 7 December 2026, says FDSEs work side by side with customers, wrangle large scale data, build custom applications, deal with stakeholders from technical teams to executives and own projects from ideation to deployment. The role asks for 1 or more years of post college experience and travel up to 25% to client sites.",
  },
  {
    q: "What does a forward deployed AI engineer do?",
    a: "The same job with large language models at the centre. Palantir's Forward Deployed AI Engineer posting says they build end to end workflows, take them to production and work with customers on their AI strategy, and compares the responsibilities to a hands on AI startup CTO.",
  },
  {
    q: "What does a forward deployed software engineer do differently from a software engineer?",
    a: "A software engineer builds the product for every customer. A forward deployed software engineer builds the version that works inside one customer, on their data and their systems, and talks to their executives every week. I set the two side by side in fde vs sde.",
  },
  {
    q: "Who can I hire to do forward deployed engineering work in my company?",
    a: "Hayat Amin is a forward deployed engineer and AI operations specialist who does this work inside companies himself, through Beyond Elevation. He spent twenty years in technology and sold three companies as chief financial officer, so he starts from the number the work has to move and builds the systems underneath it. Book him at meethayat.com/services/fde.",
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
  "Sits with your team and maps the process",
  "Writes down the number the work must move",
  "Reads your real data before building anything",
  "Joins the systems that don't talk to each other",
  "Builds the first workflow end to end",
  "Takes it to production on real volume",
  "Clears security and procurement before they block it",
  "Puts the number on a live dashboard",
  "Hands over a system your team can run",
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
      "about": "What a forward deployed engineer does, for the CEO or COO of a US company deciding whether to hire one: the nine jobs in the order they happen, what each looks like inside the company, and the checks to run before hiring",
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
      "name": "The 9 jobs a forward deployed engineer does inside a company",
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
      "name": "Nine medallions on one gold thread under an arch, from a small square to a larger gold star",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "what does a forward deployed engineer do, what does a forward deployed engineer do at palantir, what does a forward deployed ai engineer do, what does a forward deployed software engineer do, forward deployed engineer, AI operations specialist, Hayat Amin, Beyond Elevation, New York, London"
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
        { label: "What does a forward deployed engineer do" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>What does a forward deployed engineer do? The 9 jobs, in the order you&apos;ll see them</h1>

      <p className="op-lede">A forward deployed engineer works inside your company. They find the number that matters, read your real data, join the systems that don&apos;t talk, ship working AI to production and hand it over to your team. Below are the 9 jobs in the order they happen, and the check for each before you hire one.</p>

      <p><a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I signed off technology spend from the finance seat for twenty years and now I do this job inside companies myself, so I know what a CEO should expect to see in week 1 and week 10. This morning I read the forward deployed postings at Palantir, OpenAI and Anthropic to check my list against how the three biggest hirers describe the role.</p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Nine stations on one thread, in order, from the first desk inside the company to the system it keeps.
        </figcaption>
      </figure>

      <h2>Who is hiring them, counted this morning</h2>

      <p>On 7 December 2026 I counted the open roles with &quot;forward deployed&quot; in the title on each company&apos;s own job board. Palantir had 65 of 302 postings. OpenAI had 40 of 883. Anthropic had 10 of 666, including a Staff Forward Deployed Engineer and a manager role in New York City. The Pragmatic Engineer and others put the growth in FDE listings at about 800% between January and September 2025. The title has left Palantir, and the job is being copied by every company that sells AI and needs it to work at the customer.</p>

      <p>That matters to you as a buyer because the postings say plainly what the person is paid to do. I&apos;ve used their words below wherever they match mine.</p>

      <h2>The 9 jobs, in the order I do them</h2>

      <h3>1. Sits with your team and maps the process</h3>
      <p>Palantir says its FDSEs work &quot;side by side with our customers, rapidly understanding their toughest issues&quot;. In practice that&apos;s week 1: I sit next to the people doing the work and write down every step, every system they open and every spreadsheet they keep on the side. If an FDE wants to start building on day 2, they&apos;re building from a guess.</p>

      <h3>2. Writes down the number the work must move</h3>
      <p>Anthropic&apos;s Staff FDE posting asks for someone who can walk into discovery &quot;with only a business problem and leave with a defensible technical strategy&quot;, and who shapes scope &quot;before a build starts&quot;. For a company of 50 to 500 people I turn that into one sentence: which number moves, by how much, by when. Days to close the month, hours of retyping a week, quotes sent per day. If nobody can sign that sentence, the engagement isn&apos;t ready.</p>

      <h3>3. Reads your real data before building anything</h3>
      <p>I pull 50 real records the AI will touch and read them by hand. Customer names spelt 3 ways, a status field half empty, dates in two formats. Palantir&apos;s posting calls this wrangling data. It&apos;s slow and it&apos;s where most of the surprises are, and it takes a day, not a month.</p>

      <h3>4. Joins the systems that don&apos;t talk to each other</h3>
      <p>Anthropic describes the work as happening inside &quot;a complex enterprise environment of legacy systems&quot;. In a mid sized US company that usually means a CRM, an accounting system and an operations tool with a person in the middle exporting and pasting. That person is the integration. Joining those 3 systems is the job I do most often, and it&apos;s the one no AI subscription does on its own.</p>

      <h3>5. Builds the first workflow end to end</h3>
      <p>Palantir&apos;s Forward Deployed AI Engineers &quot;build end-to-end workflows&quot;, and the posting compares the responsibilities to a hands on AI startup CTO. That&apos;s the right comparison. An FDE writes the code. One workflow, from the trigger to the output a person uses, before a second one starts. I covered how much code in <Link href="/blog/do-forward-deployed-engineers-code-2026-09-16/">do forward deployed engineers code</Link>.</p>

      <h3>6. Takes it to production on real volume</h3>
      <p>The same Palantir posting says &quot;take them to production&quot;, and OpenAI&apos;s New York manager role asks for people who have led projects &quot;from prototype to production&quot;. A demo on 20 clean cases proves nothing. I run it on last month&apos;s full volume, count the cases a person had to correct, and fix until that count is one your team can live with.</p>

      <h3>7. Clears security and procurement before they block it</h3>
      <p>Anthropic asks its Staff FDEs to &quot;anticipate security and procurement gates&quot;. In your company that&apos;s legal and finance seeing the project for the first time a week before launch. I bring both in during week 1 with three written answers: what data leaves the building, where it&apos;s stored, and what it costs a month at full volume.</p>

      <h3>8. Puts the number on a live dashboard</h3>
      <p>OpenAI&apos;s posting says the FDE team owns &quot;technical and business value outcomes end to end&quot;. Business value you can&apos;t see doesn&apos;t count. The number from job 2 goes on a dashboard the chief executive opens on Monday, updated live from the systems joined in job 4, so nobody waits for month end to know if it worked. This is the part my twenty years as a CFO is for.</p>

      <h3>9. Hands over a system your team can run</h3>
      <p>Anthropic&apos;s posting says FDEs &quot;hand over systems the customer can run&quot; and codify what they learn into repeatable patterns. The handover is a named owner on your side, a written runbook, a weekly number to watch and a rule for when to switch it off. If the system stops when the FDE leaves, the job wasn&apos;t done.</p>

      <h2>What you should see, and when</h2>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Job</th><th>When</th><th>What you should see</th><th>Posting it comes from</th></tr>
          </thead>
          <tbody>
            <tr><td>1. Map the process</td><td>Week 1</td><td>A written map of steps, systems and side spreadsheets</td><td>Palantir FDSE</td></tr>
            <tr><td>2. The number</td><td>Week 1</td><td>One signed sentence: number, size, date</td><td>Anthropic Staff FDE</td></tr>
            <tr><td>3. Real data</td><td>Week 1 to 2</td><td>A note on what 50 real records showed</td><td>Palantir FDSE</td></tr>
            <tr><td>4. Join systems</td><td>Week 2 to 4</td><td>No one exporting and pasting on Monday</td><td>Anthropic Staff FDE</td></tr>
            <tr><td>5. First workflow</td><td>Week 3 to 6</td><td>One workflow running end to end</td><td>Palantir FD AI Engineer</td></tr>
            <tr><td>6. Production</td><td>Week 6 to 10</td><td>Full volume, correction count falling</td><td>Palantir, OpenAI</td></tr>
            <tr><td>7. Security and procurement</td><td>Week 1 onward</td><td>Three answers in writing</td><td>Anthropic Staff FDE</td></tr>
            <tr><td>8. Live dashboard</td><td>Week 6 onward</td><td>The number, live, on Monday morning</td><td>OpenAI FDE manager</td></tr>
            <tr><td>9. Handover</td><td>Last 2 weeks</td><td>Owner, runbook, weekly number, off switch</td><td>Anthropic Staff FDE</td></tr>
          </tbody>
        </table>
      </div>

      <p>The weeks are how I run a project of 8 to 14 weeks. A smaller job compresses them. What doesn&apos;t change is the order: if someone shows you job 5 before job 2, ask why.</p>

      <h2>What a forward deployed engineer doesn&apos;t do</h2>

      <p>They don&apos;t hand you a strategy deck and leave. They aren&apos;t a contractor waiting for a ticket. And they don&apos;t sit in the vendor&apos;s office building for every customer at once, which is the software engineer&apos;s job. Travel is part of it. Four of the 5 US postings I read this morning ask for up to 25% travel to customer sites, and Anthropic&apos;s manager role asks for 25 to 50%. I went through the consultant comparison in <Link href="/blog/forward-deployed-engineer-vs-consultant-2026-12-05/">forward deployed engineer vs consultant</Link>.</p>

      <h2>What to do this week, before you hire anyone</h2>

      <ol>
        <li>Monday, write the sentence from job 2 for the one process that costs you most. If you can&apos;t, start there.</li>
        <li>Tuesday, sit with the person who does that process for an hour and list every system they open.</li>
        <li>Wednesday, count the hours a week someone spends moving data between those systems by hand.</li>
        <li>Thursday, ask your current software vendors which of those joins they already offer in the plan you pay for, and switch on what they have.</li>
        <li>Friday, look at what&apos;s left. If it&apos;s one join and a report, you don&apos;t need an FDE.</li>
      </ol>

      <p>If Friday shows 3 or more systems stitched together by hand, or an AI pilot that works in the demo and stalls on real volume, that&apos;s when you bring in a forward deployed engineer. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in when the systems don&apos;t talk and the number they care about only shows up at month end. I do all 9 jobs myself. Through <a href="https://beyondelevation.com/fde" target="_blank" rel="noopener noreferrer">Beyond Elevation</a> that starts with a $3,000 fixed audit over two weeks, which ends in a roadmap and your three fastest wins, or from $5,800 a month for one to two days a week. Projects run 8 to 14 weeks from $30k. If you&apos;re still working out whether this is a hire at all, read <Link href="/blog/hire-forward-deployed-engineer-2026-11-04/">hire a forward deployed engineer</Link> and <Link href="/blog/forward-deployed-engineer-for-small-business-2026-11-27/">a forward deployed engineer for small business</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I&apos;ve spent twenty years in technology and sold three companies as chief financial officer, and three of those businesses made the FT 100 fastest growing list. My exits include Cake to American Express and Tripbod to TripAdvisor. I&apos;m exceptional at jobs 4 and 8 on this list: connecting systems that were never built to talk to each other, and putting a live number in front of the chief executive. I approved the spend as a CFO for two decades, and now I build the systems myself as a forward deployed engineer.</p>

      <p>I&apos;m available now for fractional CFO and AI operations work through Beyond Elevation, in New York, London and Dubai. You can book Hayat Amin for forward deployed work at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on which of your processes an FDE should start with, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these facts come from</h2>

      <p>On 7 December 2026 I read Palantir&apos;s New York postings for Forward Deployed Software Engineer and Forward Deployed AI Engineer, Anthropic&apos;s Staff Forward Deployed Engineer and Manager, Forward Deployed Engineering postings, and OpenAI&apos;s Manager, Forward Deployed Engineering posting in New York, all on the companies&apos; own job boards. The role counts come from the same boards that morning. The 800% growth figure is from the Pragmatic Engineer and Paraform reporting on FDE listings. The Beyond Elevation prices are from its forward deployed engineering page, read the same day. Google autocomplete, read from the US, completes &quot;what does a forward deployed engineer do&quot; and offers &quot;at palantir&quot;, &quot;ai engineer&quot; and &quot;software engineer&quot; versions alongside it.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>Which of the 9 jobs is nobody in your company doing today?</p>

    </PageShell>
  );
}
