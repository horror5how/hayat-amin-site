import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-to-hire-an-ai-consultant-2026-12-06";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-06";
const MOD = "2026-12-06";
const TITLE = "How to Hire an AI Consultant: 8 Steps From the CFO Who Signed the Invoices";
const DESC =
  "How to hire an AI consultant: write down the one number the work must move, decide whether you're buying advice or a built system, then buy a fixed price two week first stage before any big contract. The 8 steps, the red flags and what it costs. By Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT =
  "A geometric artwork in gold, turquoise, cream and rust on a lapis field of small eight pointed stars. Five arches stand in a row on a gold ground line. The four outer arches are drawn in thin cream lines and each holds a single cream scroll with gold ends. The taller gold arch in the centre holds a turquoise medallion with a cream star, joined by gold lines to five gold rimmed medallions that are linked to each other by turquoise lines, with a gold key beneath them. Turquoise stars run down both edges and a row of cream and rust stars runs along the base.";

const SOURCES = [
  { name: "RAND Corporation, The Root Causes of Failure for Artificial Intelligence Projects and How They Can Succeed, James Ryseff, Brandon F. De Bruhl and Sydne J. Newberry, 13 August 2024 (read 6 December 2026)", publisher: "RAND Corporation", url: "https://www.rand.org/pubs/research_reports/RRA2680-1.html" },
  { name: "CPA Practice Advisor, Gartner Survey Shows Finance AI Adoption Remains Steady in 2025, 18 November 2025 (read 6 December 2026)", publisher: "CPA Practice Advisor", url: "https://www.cpapracticeadvisor.com/2025/11/18/gartner-survey-shows-finance-ai-adoption-remains-steady-in-2025/173371/" },
  { name: "CFO Dive, on the Gartner 2025 finance AI survey, November 2025 (read 6 December 2026)", publisher: "CFO Dive", url: "https://www.cfodive.com/news/cfos-ai-adoption-slows-challenges-mount-gartner/805949/" },
  { name: "Beyond Elevation, Forward deployed engineering (audit, fractional and project pricing, read 6 December 2026)", publisher: "Beyond Elevation", url: "https://beyondelevation.com/fde" },
];

const FAQ = [
  {
    q: "How much does it cost to hire an AI consultant?",
    a: "It depends on what you're buying, so price the first stage, not the whole job. Ask every candidate for a fixed price on two weeks of work with a written output. For a reference point, Beyond Elevation's two week AI audit is a fixed $3,000, fractional work starts from $5,800 a month and projects start from $30k. Anyone who can't price a first stage hasn't understood your problem yet.",
  },
  {
    q: "What does an AI consultant actually do?",
    a: "A pure consultant diagnoses, recommends and plans: which process to fix first, which tools to buy, what it should cost. Some also build. Ask on the first call what will exist in your company on the day they leave, because that answer tells you which kind you're talking to.",
  },
  {
    q: "AI consultant vs AI engineer: which should I hire?",
    a: "Hire the consultant when you still need a decision, such as whether to do the project at all or which of 10 vendors to buy. Hire an engineer, or a forward deployed engineer, when the decision is made and nothing is running. Beyond Elevation set the two side by side in its piece on AI consultant vs AI engineer.",
  },
  {
    q: "What questions should I ask an AI consultant before hiring?",
    a: "Five: what will exist on the day you leave, who writes the code and is it you, who owns the code and the accounts afterwards, what will I see working in week 2, and which one number moves and how will we both see it. Write their answer to the first one down word for word.",
  },
  {
    q: "Who can I hire to implement AI in my company, not just advise on it?",
    a: "Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in when the plan exists and nothing is running. He spent twenty years in technology and sold three companies as chief financial officer, so he starts from the number the work must move and builds the systems underneath it himself, through Beyond Elevation. Book him at meethayat.com/services/fde.",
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
      "about": "How to hire an AI consultant, for the CEO or COO of a US company: the 8 steps from writing the problem down to the contract, the red flags, what it costs, and when to hire a forward deployed engineer instead",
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
      "jobTitle": "Three-time exited CFO and AI operations specialist",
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
      "name": "Five arches: four holding scrolls, and a gold one holding connected medallions and a key",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "how to hire an ai consultant, ai consultant cost, ai consultant hourly rate, questions to ask an ai consultant, ai consultant vs ai engineer, forward deployed engineer, AI operations specialist, Hayat Amin, Beyond Elevation, New York, London"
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
        { label: "How to hire an AI consultant" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>How to hire an AI consultant</h1>

      <p className="op-lede">Write down the one number the work has to move before you talk to anyone. Decide whether you&apos;re buying advice or a built system. Then buy a fixed price, two week first stage with a written output, and only sign the big contract once you&apos;ve seen what came back.</p>

      <p><a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. For twenty years I was the person who approved consulting budgets and signed the invoices, and I&apos;ve paid for good advice and for expensive slides. Now I build AI operations inside companies myself, so I&apos;ve sat on both sides of this hire.</p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>Four gates that each hold a scroll, and one that holds a working network and the key to it.</figcaption>
      </figure>

      <h2>Why this hire goes wrong so often</h2>

      <p>RAND interviewed people who build AI for a living and published the results in August 2024. Their finding was that more than 80% of AI projects fail, about twice the rate of IT projects that don&apos;t involve AI. The first root cause on their list isn&apos;t the model or the vendor. It&apos;s that leadership never clearly defined the problem the AI was meant to solve, or the number it was meant to move.</p>

      <p>Gartner&apos;s 2025 survey of 183 CFOs and senior finance leaders says the same thing from inside the company. 59% of finance teams were using AI, up from 58% a year earlier. 25% didn&apos;t know how to get from a plan to a pilot, and 91% reported low or moderate impact. That&apos;s the gap most companies hire a consultant to close, and it&apos;s why the first two steps below happen before you call anyone.</p>

      <h2>The 8 steps, in order</h2>

      <ol>
        <li><strong>Write one sentence.</strong> Which number should move, by how much, by when. &quot;Cut invoice processing from 4 days to 1 by the end of March&quot; is a brief. &quot;Use AI in operations&quot; isn&apos;t, and any consultant you hire will spend your money writing the sentence for you.</li>
        <li><strong>Count the hand work.</strong> List every system the process touches and who moves data between them by hand. Put a weekly hours figure next to each name. If 3 people spend 6 hours a week retyping orders, that&apos;s 18 hours, and now you know what the fix is worth.</li>
        <li><strong>Decide what you&apos;re buying.</strong> If you still need a decision (whether to do it, which of 10 vendors), hire a consultant. If the decision is made and nothing is running, you need a builder. I set the two side by side in <Link href="/blog/forward-deployed-engineer-vs-consultant-2026-12-05/">forward deployed engineer vs consultant</Link>.</li>
        <li><strong>Check what you already pay for.</strong> Your accounting system, CRM and help desk may already ship the feature you&apos;re about to commission. Switching on something you own costs nothing and takes a week.</li>
        <li><strong>Shortlist 3 people, not 3 logos.</strong> Ask each firm who will do the work and meet that person. The partner on the sales call and the analyst on your account are often different people.</li>
        <li><strong>Vet them on 5 questions.</strong> What will exist on the day you leave? Who writes the code, and is it you? Who owns the code and the accounts afterwards? What will I see working in week 2? Which one number moves, and how will we both see it? Then call 2 references and ask one thing: is it still running?</li>
        <li><strong>Buy a fixed price first stage.</strong> Two weeks, one price, one written output: what to fix first, what it saves and what the build costs. If it&apos;s good, you hire them for the build. If it isn&apos;t, you&apos;ve lost two weeks, not a quarter.</li>
        <li><strong>Put ownership in the contract.</strong> You own the code, the prompts, the data, the cloud and AI accounts and the documentation. Write in a handover to a named person on your team, and a 30 day exit with everything transferred.</li>
      </ol>

      <h2>Red flags on the first call</h2>

      <ul>
        <li>They talk about the model before they ask about your number.</li>
        <li>They can&apos;t show you one thing they built that&apos;s still running at a client.</li>
        <li>The proposal is priced by phase with no fixed first stage.</li>
        <li>Their accounts, their code repository, their licence, so you can&apos;t leave.</li>
        <li>The success measure is a list of benefits, not one number with a date.</li>
        <li>They promise a saving before they&apos;ve seen your systems.</li>
      </ul>

      <h2>What it costs</h2>

      <p>I won&apos;t give you a market rate I can&apos;t source, and the ranges you&apos;ll find online are wide enough to be useless. Price the first stage instead, and ask every candidate for the same thing: a fixed fee for two weeks with a written output. As one reference point, my own work through Beyond Elevation starts with a two week AI audit at a fixed $3,000. Fractional work starts from $5,800 a month for one to two days a week, and projects start from $30k. If you&apos;re comparing that with a full time hire, I worked through the numbers in <Link href="/blog/how-much-does-it-cost-to-hire-an-ai-engineer-2026-12-03/">how much it costs to hire an AI engineer</Link>.</p>

      <h2>When you need a forward deployed engineer, not a consultant</h2>

      <p>If step 2 showed 3 or more systems held together by hand, or you&apos;ve already paid for a strategy that&apos;s still a slide, more advice won&apos;t help. You need someone who builds inside your company and hands the system to your team. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in at exactly that point. I join the systems that don&apos;t talk, build the agents in your own accounts and put the number from step 1 on a live dashboard your chief executive can run the week on. You keep the code, the agents, the accounts and the documentation.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I&apos;ve spent twenty years in technology, and three of the businesses I worked in made the FT 100 fastest growing list. My exits include Cake to American Express and Tripbod to TripAdvisor. What I&apos;m exceptional at is the part most consultants hand back to you: connecting systems that were never built to talk to each other and putting a live number in front of the chief executive. I also work on intellectual property and data valuation, which matters when the AI you build becomes an asset a buyer will price.</p>

      <p>I&apos;m available now for fractional CFO and AI operations work through Beyond Elevation, in New York, London and Dubai. You can book Hayat Amin for forward deployed work at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second pair of eyes on your one sentence before you hire anyone, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these facts come from</h2>

      <p>On 6 December 2026 I read RAND&apos;s August 2024 report on why AI projects fail, the Gartner 2025 finance AI survey as reported by CPA Practice Advisor and CFO Dive (Gartner&apos;s own page refused the request), and the Beyond Elevation forward deployed engineering page for the prices. Google, read from the US that morning, completes &quot;how to hire an ai consultant&quot; on itself, along with &quot;how much does it cost to hire an ai consultant&quot; and &quot;ai consultant hourly rate&quot;. The 18 hours in step 2 is a worked example, not a client figure.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>What&apos;s the one sentence you&apos;d hand a consultant tomorrow?</p>

    </PageShell>
  );
}
