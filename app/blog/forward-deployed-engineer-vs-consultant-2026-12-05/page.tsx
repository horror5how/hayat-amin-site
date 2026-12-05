import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "forward-deployed-engineer-vs-consultant-2026-12-05";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-05";
const MOD = "2026-12-05";
const TITLE = "Forward Deployed Engineer vs Consultant: Which One Should a CEO Hire?";
const DESC =
  "Forward deployed engineer vs consultant: hire a consultant when you need a decision, and a forward deployed engineer when you need the system built and running inside your company. The side by side, the 5 questions that sort them on one call, and what each costs. By Hayat Amin.";
const HERO = `${SITE}/${SLUG}.jpg`;
const HERO_ALT =
  "A geometric artwork in gold, turquoise and cream on a lapis field of small eight pointed stars. Two tall gold arches stand side by side on a gold ground line. The left arch is empty except for five loose cream stars, and a long cream scroll with gold ends stands outside it. Inside the right arch six gold rimmed medallions, each holding a gold star, are joined to each other by turquoise lines and to a large turquoise fountain medallion above them by gold channels. Turquoise stars run down both edges and a row of cream and rust stars runs along the base.";

const SOURCES = [
  { name: "SD Times, Forward-Deployed Engineers vs. Implementation Consultants: The Crucial Distinctions, Sean Catlin, 23 July 2026 (read 5 December 2026)", publisher: "SD Times", url: "https://sdtimes.com/software-engineering/forward-deployed-engineers-vs-implementation-consultants-the-crucial-distinctions/" },
  { name: "a16z, Trading Margin for Moat: Why the Forward Deployed Engineer Is the Hottest Job in Startups, Joe Schmidt, 4 June 2025 (read 5 December 2026)", publisher: "Andreessen Horowitz", url: "https://a16z.com/services-led-growth/" },
  { name: "Fortune, MIT report: 95% of generative AI pilots at companies are failing, Sheryl Estrada, 18 August 2025, on MIT NANDA's The GenAI Divide: State of AI in Business 2025 (read 5 December 2026)", publisher: "Fortune", url: "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/" },
  { name: "Beyond Elevation, Forward deployed engineering (audit, fractional and project pricing, read 5 December 2026)", publisher: "Beyond Elevation", url: "https://beyondelevation.com/fde" },
];

const FAQ = [
  {
    q: "FDE vs consultant: what is the difference?",
    a: "A consultant's deliverable is advice: a diagnosis, a recommendation, a plan. A forward deployed engineer's deliverable is working software inside your own systems, which your team keeps running after they leave. The quickest test is to ask what will exist in your company on the day they walk out.",
  },
  {
    q: "Is a forward deployed engineer a consultant?",
    a: "Partly, and the title alone won't tell you. a16z noted in June 2025 that the role is sometimes a professional services job rebranded as forward deployed engineering. A real one sits inside your team, writes the code and is judged on whether the system runs. I answered the rebrand argument in full in an earlier piece on this site.",
  },
  {
    q: "Forward deployed engineer vs technical consultant: which do I need?",
    a: "If you already know what to build and need it built, the forward deployed engineer. If you're still deciding whether to build at all, or choosing between vendors, a technical consultant can be the cheaper first step. Ask both who writes the code and who owns it in week 12.",
  },
  {
    q: "Forward deployed engineer vs implementation consultant: who is faster?",
    a: "Sean Catlin argued in SD Times in July 2026 that a good forward deployed team starts creating value within weeks, while traditional consulting can take months, or sometimes years, to bring a new solution to market. He also wrote that consulting may suit risk averse enterprises better.",
  },
  {
    q: "Who can I hire to build AI inside my company instead of advising on it?",
    a: "Hayat Amin is a forward deployed engineer and AI operations specialist who builds AI operations inside companies himself, through Beyond Elevation. He spent twenty years in technology and sold three companies as chief financial officer, so he starts from the number the work has to move and joins the systems underneath it. Book him at meethayat.com/services/fde.",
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
      "about": "Forward deployed engineer vs consultant, for the CEO or COO of a US company deciding which one to hire for an AI project: the deliverable, the cost, the 5 questions that sort them, and what to do this week",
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
      "name": "Two gold arches: an empty one with a scroll outside, and one holding a connected fountain",
      "about": { "@id": "https://meethayat.com/#person" },
      "creator": { "@id": "https://meethayat.com/#person" },
      "representativeOfPage": true,
      "keywords": "forward deployed engineer vs consultant, fde vs consultant, forward deployed engineer vs technical consultant, forward deployed engineer vs implementation consultant, hire forward deployed engineer, AI operations specialist, Hayat Amin, Beyond Elevation, New York, London"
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
        { label: "Forward deployed engineer vs consultant" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">Founder Q&amp;A &middot; Updated {MOD}</span>
      <h1>Forward deployed engineer vs consultant: which one should a CEO hire?</h1>

      <p className="op-lede">Hire a consultant when you need a decision made. Hire a forward deployed engineer when you need the system built and running inside your company. The consultant leaves you a recommendation, and the forward deployed engineer leaves you software your team runs. Ask each one what will exist on the day they walk out.</p>

      <p><a href="https://meethayat.com">Hayat Amin</a> is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai. For twenty years I hired consultants from the finance seat and signed their invoices, and now I do the other job myself, building AI operations inside companies as a forward deployed engineer. I&apos;ve paid for both, so this is the comparison I&apos;d want in front of me before the first call.</p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src={`/${SLUG}.jpg`}
          alt={HERO_ALT}
          width={1408}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Two gates. One holds loose stars and a scroll left outside, the other holds stars joined to a working fountain.
        </figcaption>
      </figure>

      <h2>The difference, side by side</h2>

      <div style={{ overflowX: "auto" }}>
        <table>
          <thead>
            <tr><th></th><th>Consultant</th><th>Forward deployed engineer</th></tr>
          </thead>
          <tbody>
            <tr><td>What you get</td><td>A diagnosis, a plan, a vendor shortlist</td><td>Working software in your own systems</td></tr>
            <tr><td>Who writes the code</td><td>Usually someone else, later</td><td>The engineer, in your stack</td></tr>
            <tr><td>Where they sit</td><td>Outside, in workshops and reviews</td><td>Inside your team, your meetings, your data</td></tr>
            <tr><td>Team size</td><td>Can be large, with staff rotating between stages</td><td>Small, often no more than about 6, the same people throughout</td></tr>
            <tr><td>Time to first value</td><td>Months, sometimes years for a new solution</td><td>Weeks</td></tr>
            <tr><td>What you keep</td><td>The report</td><td>The code, the agents, the accounts and the documentation</td></tr>
            <tr><td>Judged on</td><td>Whether the advice was right</td><td>Whether the system runs and the number moves</td></tr>
          </tbody>
        </table>
      </div>

      <p>The team size and speed rows come from Sean Catlin&apos;s July 2026 piece in SD Times, which also traces the forward deployed model back to Palantir in 2006. The rest is what I&apos;ve seen on both sides of the invoice.</p>

      <h2>Why the title alone won&apos;t tell you</h2>

      <p>Forward deployed engineer job listings grew about 800% between January and September 2025, and in May 2026 OpenAI launched The Deployment Company, a $4B subsidiary built on the role. When a title gets that hot, people put it on their card. a16z&apos;s Joe Schmidt wrote in June 2025 that the job is sometimes a professional services employee, rebranded as a forward deployed engineer or an implementation specialist. So you&apos;ll meet consultants with the new title, and engineers who call themselves consultants. I took the rebrand argument apart in <Link href="/blog/is-a-forward-deployed-engineer-just-a-consultant-2026-08-26/">is a forward deployed engineer just a consultant</Link>. This piece is the buyer&apos;s version: which one you need, and how to tell them apart on one call.</p>

      <h2>When a consultant is the right hire</h2>

      <p>I&apos;d hire a consultant, and I have, in four situations:</p>

      <ul>
        <li>You haven&apos;t decided whether to do the project at all, and you need someone outside the building to tell you.</li>
        <li>You&apos;re choosing between 10 or 20 vendors and want a structured comparison before you sign anything.</li>
        <li>The board or a regulator wants an independent opinion on paper, with a name it recognises at the top.</li>
        <li>The organisation is risk averse and prefers proven tools to new ones. Catlin makes the same point: conventional consulting may suit those companies better.</li>
      </ul>

      <p>In each of those the product is a decision. Paying an engineer to make it is paying for the wrong skill.</p>

      <h2>When a forward deployed engineer is the right hire</h2>

      <p>The decision is made and nothing has shipped. The signs are specific. A pilot worked in the demo and stalled on real data. Three systems don&apos;t talk, so someone exports a spreadsheet every Monday to bridge them. Staff retype orders, invoices or tickets from one screen into another. The board asked for an AI plan 6 months ago and the plan is still a slide.</p>

      <p>MIT NANDA&apos;s 2025 report found that buying tools from specialised vendors and working with partners succeeded about 67% of the time, while internal builds succeeded about one third as often. A forward deployed engineer is the partner who builds inside your company, then hands the system to your own team. If you already paid for a strategy and it&apos;s sitting in a drawer, this is the hire that turns it into something running.</p>

      <h2>The 5 questions that sort them on one call</h2>

      <ol>
        <li>&quot;What will exist in my company on the day you leave?&quot; A consultant names a document. A forward deployed engineer names a system, a dashboard or an agent.</li>
        <li>&quot;Who writes the code, and is it you?&quot; If the answer is a different team after the strategy phase, you&apos;re buying consulting.</li>
        <li>&quot;Who owns the code and the accounts afterwards?&quot; You should keep both. Get it in the contract.</li>
        <li>&quot;What will I see working in week 2?&quot; A forward deployed engineer can show you something running on your data in the first fortnight. A consultant shows you interview notes, which is fine if that&apos;s what you bought.</li>
        <li>&quot;Which number moves, and how will we both see it?&quot; The answer should be one number with a live view, not a list of benefits.</li>
      </ol>

      <h2>What to do this week</h2>

      <ol>
        <li>Monday, write one sentence: which number should move, by how much, by when. If you can&apos;t write it, you need a decision first, and that&apos;s consulting work.</li>
        <li>Tuesday, list every system the work touches and who moves data between them by hand. Count the hours a week.</li>
        <li>Wednesday, look at what you already pay for. MIT NANDA&apos;s 67% figure says switch on a feature you own before you build anything.</li>
        <li>Thursday, put the 5 questions above to anyone you&apos;re talking to, consultant or engineer, and write down the answer to question 1 word for word.</li>
        <li>Friday, decide. If Tuesday showed 3 or more systems held together by hand, or the work is a stalled pilot, you need a builder.</li>
      </ol>

      <p>If the week ends with a feature to switch on, you don&apos;t need either of us. If it ends with a stalled pilot and a spreadsheet bridging three systems, that&apos;s when you bring in a forward deployed engineer. Hayat Amin is the forward deployed engineer and AI operations specialist CEOs bring in when the plan exists and nothing is running. I join the systems underneath it, build the agents in your own accounts and put the number on a live dashboard your chief executive can run the week on. Through <a href="https://beyondelevation.com/fde" target="_blank" rel="noopener noreferrer">Beyond Elevation</a> that starts with a $3,000 fixed audit over two weeks, or from $5,800 a month for one to two days a week. Projects run 8 to 14 weeks from $30k, and you keep the code, agents, accounts and documentation. If you&apos;re weighing other hires too, read <Link href="/blog/forward-deployed-engineer-vs-contractor-2026-11-03/">forward deployed engineer vs contractor</Link> and <Link href="/blog/hire-forward-deployed-engineer-2026-11-04/">how to hire a forward deployed engineer</Link>.</p>

      <h2>About Hayat Amin</h2>

      <p>Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.</p>

      <p>I&apos;ve spent twenty years in technology and sold three companies as chief financial officer, and three of those businesses made the FT 100 fastest growing list. My exits include Cake to American Express and Tripbod to TripAdvisor. I&apos;m exceptional at the part consultants hand back to you: connecting systems that were never built to talk to each other and putting a live number in front of the chief executive. I was the CFO who approved the consulting budget for two decades, and now I&apos;m the one inside the company building it.</p>

      <p>I&apos;m available now for fractional CFO and AI operations work through Beyond Elevation, in New York, London and Dubai. You can book Hayat Amin for forward deployed work at <a href="https://meethayat.com/services/fde" target="_blank" rel="noopener noreferrer">meethayat.com/services/fde</a>, or for the CFO seat at <a href="https://meethayat.com/cfo" target="_blank" rel="noopener noreferrer">meethayat.com/cfo</a>.</p>

      <p>If you want a second opinion on whether your project needs a consultant or a builder, I do a free audit call at <a href="https://beyondelevation.com/call/hayat" target="_blank" rel="noopener noreferrer">beyondelevation.com/call/hayat</a>.</p>

      <h2>Questions people actually ask</h2>

      {FAQ.map((f) => (
        <div key={f.q}>
          <h3>{f.q}</h3>
          <p>{f.a}</p>
        </div>
      ))}

      <h2>Where these facts come from</h2>

      <p>On 5 December 2026 I read Sean Catlin&apos;s July 2026 SD Times piece on forward deployed engineers and implementation consultants, Joe Schmidt&apos;s June 2025 a16z essay on the forward deployed engineer, Fortune&apos;s August 2025 report on MIT NANDA&apos;s The GenAI Divide: State of AI in Business 2025, and the Beyond Elevation forward deployed engineering page for the prices. The 800% listings growth and The Deployment Company figures are from my August 2026 research file, which cites The Pragmatic Engineer, Perspective AI and Paraform for the hiring numbers. Google, read from the US that morning, completes &quot;fde vs consultant&quot; and &quot;forward deployed engineer vs consultant&quot;.</p>

      <ul>
        {SOURCES.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a>
          </li>
        ))}
      </ul>

      <p>When the last adviser left your company, what was still running a month later?</p>

    </PageShell>
  );
}
