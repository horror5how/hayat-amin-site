import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-to-measure-ai-agent-accuracy-in-production-2026-12-28";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-28";
const MOD = "2026-12-28";
const TITLE = "How to measure AI agent accuracy in production";
const DESC =
  "Have a person grade a random sample of the agent's finished cases every week. 95 right out of 100 means true accuracy sits between about 89% and 98%. The sample size table, the override rate and the first five steps, by Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT = "A geometric artwork in gold, turquoise, cream and rust on a lapis field of eight pointed stars. Inside a tall gold arch stands a square panel of one hundred small star tiles, ten by ten. Almost all are turquoise and a few are rust. A large gold magnifying lens rests on the right of the panel and enlarges a single rust tile among its turquoise neighbours.";

const SOURCES = [
  { name: "LangChain, 2027 State of Agent Engineering (1,106 responses, 3 November to 7 December 2026)", publisher: "LangChain", url: "https://www.langchain.com/state-of-agent-engineering" },
  { name: "NIST/SEMATECH e-Handbook of Statistical Methods, 7.2.4.1 Confidence intervals (the Wilson method)", publisher: "NIST", url: "https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm" },
  { name: "CMSWire, What Decision Quality Metrics Reveal About Autonomous Agents (15 August 2026)", publisher: "CMSWire", url: "https://www.cmswire.com/customer-experience/what-decision-quality-metrics-reveal-about-autonomous-agents/" },
  { name: "CIO, Your agentic AI results can't be checked. Here's how to fix that", publisher: "CIO", url: "https://cio.com/article/4249739/your-agentic-ai-results-cant-be-checked-heres-how-to-fix-that.html" },
];

const FAQ = [
  {
    q: "How do you test AI agent accuracy before launch?",
    a: "Run it on 100 past cases where you already know the right answer, and compare. That's your baseline. Then keep sampling after launch, because live cases change and old test cases don't.",
  },
  {
    q: "What is a good accuracy rate for an AI agent?",
    a: "There's no single published standard I'd trust. Measure how often your own staff get the same job right, using the same sample and the same reviewer. The agent should match that before it works without a person approving each case.",
  },
  {
    q: "Who can I hire to measure and fix an AI agent in production?",
    a: "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. He sets up the weekly sample, the override log and the live accuracy number, then fixes the causes behind the errors.",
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
      "about": "How a CEO or COO measures AI agent accuracy in production: a weekly random sample graded by a person, how many cases to check, what the override rate shows, and when to bring in a forward deployed engineer",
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
      "name": "A panel of one hundred star tiles with a gold lens enlarging one rust tile",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how to measure ai agent accuracy in production, ai agent accuracy, how to test ai agent accuracy, ai agent evaluation, ai agent override rate, AI operations specialist, forward deployed engineer, Hayat Amin, Beyond Elevation, New York, London, Dubai"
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
        { label: "AI agent accuracy" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How to measure AI agent accuracy in production</h1>

      <p className="op-lede">Every week, have a person who knows the job mark a random sample of the agent's finished cases right or wrong. Accuracy is the number right divided by the number checked. If 95 out of 100 are right, the true figure sits between about 89% and 98%.</p>

      <p>This is for the CEO or COO with an agent already doing live work and nobody able to say how often it's wrong. <a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. I spent 20 years being asked to prove a number, and I hold an agent to the same standard.</p>

      <h2>In short</h2>
      <ul>
        <li>Only 12% of teams are very confident they'd quickly spot a meaningful drop in agent quality, in LangChain's survey of 1,106 people.</li>
        <li>A sample of 50 cases is too small to tell a good agent from a poor one. Start at 100 a week and build to 400 a month.</li>
        <li>An agent that's right 95% of the time on each step gets a five step job fully right about 77% of the time.</li>
      </ul>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>One hundred finished cases, a few of them wrong. You only find the rust ones by picking tiles at random and looking closely.</figcaption>
      </figure>

      <h2>How many cases do I need to check?</h2>

      <p>Check 100 a week for each job the agent does. A small sample gives you a score that looks precise and isn't. This table shows how wide the real range is each time.</p>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th>Cases checked</th><th>Mistakes found</th><th>Score</th><th>Where true accuracy probably sits</th></tr>
          </thead>
          <tbody>
            <tr><td>50</td><td>3</td><td>94%</td><td>84% to 98%</td></tr>
            <tr><td>100</td><td>5</td><td>95%</td><td>89% to 98%</td></tr>
            <tr><td>200</td><td>10</td><td>95%</td><td>91% to 97%</td></tr>
            <tr><td>400</td><td>20</td><td>95%</td><td>92% to 97%</td></tr>
          </tbody>
        </table>
      </div>

      <p>The ranges are my sums, using the Wilson method in the handbook published by NIST, the US standards institute, at 95% confidence. Four weeks at 100 cases gets you to the bottom row.</p>

      <p>Pick the cases at random. If your team only checks the ones that look odd, you're measuring the odd ones.</p>

      <h2>What should I count as a mistake?</h2>

      <p>Count a case as wrong if the finished result was wrong, even when most of the steps were right. Take an agent that reads an email, finds the customer, checks the policy, drafts a reply and updates the record. At 95% a step, and if the errors are independent, 0.95 multiplied by itself five times is 77%.</p>

      <p>Then mark which mistakes cost something. A clumsy sentence isn't a refund to the wrong customer. I'd report two numbers, all mistakes and the ones that touched money or a customer.</p>

      <h2>What does the override rate tell me?</h2>

      <p>It tells you how often your staff change or undo what the agent did. Divide the cases a person changed by the cases a person reviewed. I couldn't find a published benchmark worth quoting, so track your own trend.</p>

      <p>A low rate can be bad news. CMSWire's August 2026 piece on agent metrics warns that it can mean staff are approving without looking. Your weekly sample catches that, because someone grades the case properly. If overrides are 2% and the sample finds 8% wrong, people may have stopped checking.</p>

      <p>CIO makes the other point I'd act on first: if overrides aren't logged, none of your agent figures mean what they seem to.</p>

      <h2>What should I do this week?</h2>

      <ol>
        <li>Pick one agent and one job. Write down what a right answer is, on one page.</li>
        <li>Check that every override is logged with who changed it and why. Open the log yourself.</li>
        <li>Pull 100 random finished cases from last week. Have someone who knows the job grade them, without seeing the agent's confidence score.</li>
        <li>Grade 100 cases your staff did by hand the same way. That's the number the agent has to match.</li>
        <li>Name one owner and set a stop line. If accuracy falls below the staff figure two weeks running, a person approves every case until it's fixed.</li>
      </ol>

      <p>At three minutes a case, 100 cases is five hours a week. If the score is poor, my guide to <Link href="/blog/why-ai-agents-fail-in-production-2026-11-10/">why AI agents fail in production</Link> covers the usual causes, and <Link href="/blog/how-do-i-measure-roi-on-ai-agents-2026-08-27/">measuring ROI on AI agents</Link> covers whether it's paying for itself.</p>

      <h2>When do I need a forward deployed engineer for this?</h2>

      <p>You need one when you can't pull the sample, because the agent's work is spread over several systems and nothing records what it did. You also need one when the score is poor and nobody can find out why. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs call to build the log, put a live accuracy number on the dashboard and fix what's behind the errors.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I've spent 20 years in technology, sold three companies as CFO, and three of those businesses made the FT 100 fastest growing list. I'm at my best where an AI agent meets real company systems: connecting them, logging what the agent did and giving the CEO a live number to run the week on. I'm available now for fractional CFO and AI operations work through Beyond Elevation. You can book Hayat Amin for the build at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on what to automate first, or on an agent you already run, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these numbers come from</h2>

      <p>All read on 28 December 2026. The 12% and the 1,106 responses are LangChain's. The accuracy ranges, the 77% and the five hours are my own arithmetic. The 100 a week, the stop line and the 2% against 8% example are my working rules and illustration, not industry benchmarks.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>If I asked you today how often your agent is wrong, who would you ask?</p>

    </PageShell>
  );
}
