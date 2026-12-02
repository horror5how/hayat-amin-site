import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "ai-finance-transformation";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-02";
const MOD = "2026-12-02";
const TITLE = "AI Finance Transformation Without a Transformation Programme";
const DESC =
  "You change a finance function with AI by adding one agent at a time, each with one owner and one number, every 4 to 6 weeks, instead of launching a programme. In a 100 person company that covers close, cash, reporting and collections in 9 to 12 months. The order, the gates and the cost. By Hayat Amin.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-event.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, fractional CFO, AI operator, and IP & patent strategist (New York City, USA). Hayat Amin builds and runs AI systems for ai finance transformation without a transformation programme";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: URL },
  openGraph: {
    type: "article",
    url: URL,
    title: TITLE,
    description: DESC,
    images: [
      {
        url: PORTRAIT,
        width: 1400,
        height: 1400,
        alt: PORTRAIT_ALT,
      }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [{ url: PORTRAIT, alt: PORTRAIT_ALT }],
  },
};

const LEAD_ANSWER =
  "You change a finance function with AI by adding one agent at a time, each with one owner and one number it has to move, roughly every 4 to 6 weeks, instead of launching a programme with a steering committee and a new operating model. In a 100 person company that chain covers close, cash, reporting and collections in 9 to 12 months, for £1,500 to £4,000 a month in software and about 2 hours a week of the CFO.";

const FAQ_LEAD =
  "The CFO. Not a transformation director, not IT, not a consultant. The CFO owns the list of agents and the order, and each agent gets its own owner, usually the controller or the FP&A lead. I'd rather a CFO spend 2 hours a week on this than hand it to someone with a bigger title and no seat at the close. If the CFO hasn't used the tools, I start there.";

const FAQ_BIG4 =
  "For a 30 to 500 person company, usually no. A large firm's programme starts with discovery and a target operating model, and the first live agent often arrives after 6 months. You need someone who has run a close and can build the first agent in week 5. A big firm earns its fee on an ERP replacement across several countries, which is a different job.";

const FAQ_JOBS =
  "In my clients it hasn't cut heads. It cuts hours. A controller who spent 12 hours a month on bank matching spends 3, and the time goes to cash and supplier work nobody had time for. What changes is hiring: the next 2 or 3 finance hires as the company grows often don't happen. I tell the team that in week 1, plainly, because they'll guess anyway.";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${URL}#article`,
      headline: TITLE,
      description: DESC,
      url: URL,
      inLanguage: "en",
      datePublished: PUB,
      dateModified: MOD,
      image: [{ "@id": `${URL}#portrait` }],
      author: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      mainEntityOfPage: URL,
      about: [
        { "@type": "Thing", name: "AI finance transformation" },
        { "@type": "Thing", name: "AI agents in finance" },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How do you transform a finance function with AI without a transformation programme?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Who should lead an AI finance transformation?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_LEAD },
        },
        {
          "@type": "Question",
          name: "Do I need a Big Four firm for an AI finance transformation?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_BIG4 },
        },
        {
          "@type": "Question",
          name: "Will AI finance transformation cut finance jobs?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_JOBS },
        }],
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      url: PORTRAIT,
      contentUrl: PORTRAIT,
      caption: PORTRAIT_ALT,
      name: "Hayat Amin, New York City",
      about: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      representativeOfPage: true,
      keywords: "Hayat Amin, AI finance transformation, AI in finance, AI for CFOs, AI coach for CFOs, AI-native CFO, New York City",
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${URL}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: TITLE, item: URL }],
    }],
};

const th = { textAlign: "left" as const, borderBottom: "1px solid rgba(128,128,128,0.4)", padding: "0.5rem 0.4rem" };
const td = { padding: "0.5rem 0.4rem", borderBottom: "1px solid rgba(128,128,128,0.15)" };
const tdLast = { ...td, borderBottom: "none" };

export default function Page() {
  return (
    <PageShell
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Blog", href: "/blog/" },
        { label: "AI Finance Transformation Without a Transformation Programme" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI for CFOs · Updated {MOD}</span>
      <h1>AI Finance Transformation Without a Transformation Programme</h1>
      <p className="op-lede">
        You change a finance function with AI by adding one agent at a time,
        each with one owner and one number it has to move, roughly every 4 to
        6 weeks, instead of launching a programme with a steering committee
        and a new operating model. In a 100 person company that chain covers
        close, cash, reporting and collections in 9 to 12 months, for £1,500
        to £4,000 a month in software and about 2 hours a week of the CFO.
      </p>

      <h2>Why finance programmes stall before anything goes live</h2>
      <p>
        The programme version starts with a discovery phase. 8 to 12 weeks of
        interviews, a current state map, a target operating model deck of 60
        slides, and a business case that assumes a new ERP. By month 4 the
        finance team has spent a few hundred hours in workshops and the close
        still takes 12 days.
      </p>
      <p>
        I&apos;ve been asked to pick up three of these in the last two years.
        Each one had a steering committee that met every fortnight and not a
        single agent running in production. The team had stopped believing
        the slides by month 3, and I don&apos;t blame them.
      </p>
      <p>
        The deeper problem is that a programme bets everything on the design
        being right before anyone has seen an agent touch your ledger. You
        learn more from 30 days of one agent proposing bank matches than from
        12 weeks of interviews. The design should come out of the work, not
        go in front of it.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-event.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin in New York City. He builds AI into finance operations
          one agent at a time and coaches CFOs to run the same chain.
        </figcaption>
      </figure>

      <h2>Programme or chain, side by side</h2>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Question</th>
            <th style={th}>Programme</th>
            <th style={th}>Chain of agents</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>First live result</td>
            <td style={td}>Month 6 or later</td>
            <td style={td}>Week 5 to 8</td>
          </tr>
          <tr>
            <td style={td}>Who owns it</td>
            <td style={td}>A programme office</td>
            <td style={td}>CFO owns the list, one named owner per agent</td>
          </tr>
          <tr>
            <td style={td}>What the board sees at month 3</td>
            <td style={td}>A design and a budget request</td>
            <td style={td}>One number that moved, with the baseline next to it</td>
          </tr>
          <tr>
            <td style={tdLast}>If it stops halfway</td>
            <td style={tdLast}>Sunk cost and nothing running</td>
            <td style={tdLast}>The agents already live keep working</td>
          </tr>
        </tbody>
      </table>
      <p>
        The last row is the one I&apos;d show a board. A chain that stops at
        agent 3 still leaves you with 3 agents doing real work every day.
      </p>

      <h2>The five rules I run it on</h2>

      <h3>1. No programme office. The CFO keeps the list.</h3>
      <p>
        One page, owned by the CFO, with every agent planned for the next 12
        months, its owner, its number and its status. A 30 minute review once
        a month replaces the steering committee. If an agent has no owner by
        name, it isn&apos;t on the list yet.
      </p>

      <h3>2. Measure the close before anything is built</h3>
      <p>
        Week 1 is a stopwatch. Days to close, hours per step, unmatched bank
        lines and how old they are. It takes 2 or 3 days and it&apos;s the
        only way anyone will believe the results later. The first 90 days are
        laid out in{" "}
        <Link href="/blog/cfo-ai-roadmap">the 90 day AI roadmap for a CFO</Link>.
      </p>

      <h3>3. Add one agent every 4 to 6 weeks, in this order</h3>
      <p>
        The next agent starts only when the last one has run for 30 days with
        90% or more of its proposals accepted and no mistake repeated. The
        order below fits most of the 30 to 500 person companies I work with.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Months</th>
            <th style={th}>Agent</th>
            <th style={th}>Owner</th>
            <th style={th}>Number it moves</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>1 to 2</td>
            <td style={td}>Bank match, proposed overnight</td>
            <td style={td}>Controller</td>
            <td style={td}>Hours on matching, unmatched lines</td>
          </tr>
          <tr>
            <td style={td}>3 to 4</td>
            <td style={td}>Variance commentary first draft</td>
            <td style={td}>FP&amp;A lead</td>
            <td style={td}>Days from close to pack</td>
          </tr>
          <tr>
            <td style={td}>4 to 6</td>
            <td style={td}>Collections chasers and cash runway</td>
            <td style={td}>Credit controller</td>
            <td style={td}>Debtor days</td>
          </tr>
          <tr>
            <td style={td}>6 to 9</td>
            <td style={td}>Board pack draft from source data</td>
            <td style={td}>CFO</td>
            <td style={td}>Hours to build the pack</td>
          </tr>
          <tr>
            <td style={tdLast}>9 to 12</td>
            <td style={tdLast}>Accruals and intercompany proposals</td>
            <td style={tdLast}>Controller</td>
            <td style={tdLast}>Working days to close</td>
          </tr>
        </tbody>
      </table>
      <p>
        Why each one sits where it does is in{" "}
        <Link href="/blog/ai-agents-for-finance">AI agents for finance</Link>,
        and the first one is covered step by step in{" "}
        <Link href="/blog/ai-month-end-close">AI month end close</Link>.
      </p>

      <h3>4. Fix the data where an agent hits it</h3>
      <p>
        A programme usually wants the ledger cleaned and the ERP replaced
        before anything else. I fix what the next agent needs and leave the
        rest. The bank match needs clean customer and supplier records, so
        that gets 40 to 80 hours of work. The chart of accounts waits until
        the board pack agent shows which codes cause trouble. I only move a
        client off its ERP when it can&apos;t give a read only user to an
        agent, which has happened once in my last eight clients. The gates
        are in{" "}
        <Link href="/blog/ai-finance-stack">the CFO&apos;s AI stack</Link>.
      </p>

      <h3>5. Change tasks, not the org chart</h3>
      <p>
        Nobody gets a new job title in month 1. Each person loses one task to
        an agent and gains the approval of what that agent proposes. Nothing
        posts to the ledger without a human click, and the log is kept 12
        months. The four rules behind that are in{" "}
        <Link href="/blog/ai-finance-governance">AI governance for finance</Link>.
        The org chart changes later, when you can see which roles have
        shrunk, usually around month 9.
      </p>

      <h2>From my operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for
        CFOs who teaches finance leaders how to build AI into finance
        operations. I spent twenty years in the C-suite, with three exits and
        three FT100 listings. Now I build and run AI agent systems inside
        companies, across finance, sales pipeline, onboarding and compliance
        evidence, and I coach CFOs one to one on the same work.
      </p>
      <p>
        Inside one client I run, the chain is five agents deep after 11
        months. The bank match runs at 5am, the CFO gets a live cash runway
        figure before 7, and the pack draft lands 2 days after close instead
        of 8. There was never a programme name, a kick off event or a
        steering committee. The finance team is the same size it was at the
        start, and the company is 40% bigger.
      </p>

      <h2>Who should lead an AI finance transformation?</h2>
      <p>{FAQ_LEAD}</p>

      <h2>Do I need a Big Four firm for an AI finance transformation?</h2>
      <p>{FAQ_BIG4}</p>

      <h2>Will AI finance transformation cut finance jobs?</h2>
      <p>{FAQ_JOBS}</p>

      <h2>Where I come in</h2>
      <p>
        This is the chain I build inside finance teams and the one I coach
        CFOs to run themselves. In the first session we write your one page
        list together: the agents, the order, the owners and the number each
        one has to move. The full map of the topic is at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>, what the function looks
        like at month 12 is at{" "}
        <Link href="/ai-native-cfo">the AI-native CFO</Link>, and the sessions
        are at <Link href="/coach">coaching for CFOs</Link>. Which agent would
        go first on your list? Start at <Link href="/">meethayat.com</Link>{" "}
        and tell me.
      </p>
    </PageShell>
  );
}
