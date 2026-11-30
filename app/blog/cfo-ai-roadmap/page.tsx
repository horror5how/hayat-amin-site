import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "cfo-ai-roadmap";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-11-30";
const MOD = "2026-11-30";
const TITLE = "A 90 Day AI Roadmap for a CFO";
const DESC =
  "A CFO's 90 day AI roadmap has four phases: 2 weeks to measure the close, 2 weeks to set the rules, 4 weeks to put one agent live on the bank match, and 4 weeks to add a second agent and show the board one number that moved. Weeks, gates, owners and cost. By Hayat Amin.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-presentation1.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, fractional CFO, AI operator, and IP & patent strategist (Dubai, United Arab Emirates). Hayat Amin builds and runs AI systems for a 90 day ai roadmap for a cfo";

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
  "A CFO's 90 day AI roadmap has four phases: 2 weeks to measure the close, 2 weeks to set the rules and access, 4 weeks to put one agent live on the bank match, and 4 weeks to add a second agent and report to the board. At day 90 you should have one number that moved, usually close days or hours of manual matching, and the next two agents named for the following quarter.";

const FAQ_FIRST =
  "Time your close. Write down how many working days it takes, how many hours each step eats, and how many bank lines are unmatched today. That sheet takes 2 or 3 days and it's the only way to prove anything at day 90. The first thing I build after that is the bank match, because it runs every day and a controller can check it in 10 minutes.";

const FAQ_LONG =
  "90 days gets one agent live and proven, and a second one started. The full stack, from a clean ledger to 3 to 5 agents with a log under them, takes 4 to 6 months in a 100 person company. Covering the whole finance function, close, cash, reporting and collections, takes 9 to 12 months. Anyone promising the whole function in a quarter is selling seats, not results.";

const FAQ_TEAM =
  "Give each person one task the agent takes off them, and put one name on each agent. The controller owns the bank match and approves its proposals. The FP&A lead owns the commentary draft. Nobody gets extra reporting to feed the AI. In my experience a team that sees 6 hours a week come back by week 8 stops asking whether AI is safe and starts asking for the next one.";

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
        { "@type": "Thing", name: "CFO AI roadmap" },
        { "@type": "Thing", name: "AI in finance teams" },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What should a CFO's 90 day AI roadmap look like?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "What should a CFO do first with AI?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_FIRST },
        },
        {
          "@type": "Question",
          name: "How long does it take to bring AI into a finance team?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_LONG },
        },
        {
          "@type": "Question",
          name: "How do I get my finance team to use AI?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_TEAM },
        }],
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      url: PORTRAIT,
      contentUrl: PORTRAIT,
      caption: PORTRAIT_ALT,
      name: "Hayat Amin, Dubai",
      about: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      representativeOfPage: true,
      keywords: "Hayat Amin, CFO AI roadmap, AI in finance, AI for CFOs, AI coach for CFOs, AI-native CFO, Dubai",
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
        { label: "A 90 Day AI Roadmap for a CFO" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI for CFOs · Updated {MOD}</span>
      <h1>A 90 Day AI Roadmap for a CFO</h1>
      <p className="op-lede">
        A CFO&apos;s 90 day AI roadmap has four phases: 2 weeks to measure the
        close, 2 weeks to set the rules and access, 4 weeks to put one agent
        live on the bank match, and 4 weeks to add a second agent and report to
        the board. At day 90 you should have one number that moved, usually
        close days or hours of manual matching, and the next two agents named
        for the following quarter.
      </p>

      <h2>Why most CFO AI plans stall by week 6</h2>
      <p>
        The usual first move is seats. A CFO buys model licences for all 12
        people in finance, runs a lunch and learn, and asks everyone to find
        uses. By week 6 three people use it to rewrite emails and nobody can
        say what changed in the close.
      </p>
      <p>
        The second mistake is starting with forecasting. It&apos;s the most
        interesting job and the hardest to check, because you only find out a
        forecast was wrong 3 months later. I&apos;ve seen CFOs spend a whole
        quarter on an AI forecast and end it with a nicer chart and the same
        15 day close.
      </p>
      <p>
        Both mistakes have the same root. Nobody measured anything in week 1,
        so at day 90 there&apos;s nothing to compare against. A board will
        forgive a small result. It won&apos;t fund a second quarter on a
        feeling.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-presentation1.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin in Dubai. He builds AI into finance operations and
          coaches CFOs one to one on the 90 day plan below.
        </figcaption>
      </figure>

      <h2>The 90 days, phase by phase</h2>
      <p>
        Each phase ends on a gate. If the gate isn&apos;t passed, the next
        phase waits. I&apos;d rather a client finish day 90 with one agent
        that works than three that need watching.
      </p>

      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Weeks</th>
            <th style={th}>Work</th>
            <th style={th}>Owner</th>
            <th style={th}>Gate</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>1 to 2</td>
            <td style={td}>Time the close, count unmatched bank lines, list the 10 tasks that eat most hours</td>
            <td style={td}>CFO and controller</td>
            <td style={td}>A one page baseline the board could read</td>
          </tr>
          <tr>
            <td style={td}>3 to 4</td>
            <td style={td}>One workspace behind single sign on, read only ledger user, written data rules</td>
            <td style={td}>CFO, with IT</td>
            <td style={td}>No personal AI accounts in finance, policy page signed</td>
          </tr>
          <tr>
            <td style={td}>5 to 8</td>
            <td style={td}>Bank match agent proposes, controller approves every morning</td>
            <td style={td}>Controller</td>
            <td style={td}>30 days running, 90% of proposals accepted, no error twice</td>
          </tr>
          <tr>
            <td style={tdLast}>9 to 12</td>
            <td style={tdLast}>Variance commentary draft, board slide with before and after</td>
            <td style={tdLast}>FP&amp;A lead</td>
            <td style={tdLast}>One number moved, next 2 agents named with owners</td>
          </tr>
        </tbody>
      </table>

      <h3>Weeks 1 to 2: measure before you buy anything</h3>
      <p>
        I sit with the controller and time last month&apos;s close step by
        step. How many working days, how many hours on bank matching,
        accruals, intercompany and the pack. I count the unmatched bank lines
        and note how old they are. Then I list the 10 tasks that take the most
        hours across the team each month.
      </p>
      <p>
        In the 30 to 500 person companies I work with, bank matching and pack
        commentary are in the top 3 almost every time. That&apos;s where the
        roadmap points. The baseline fits on one page and takes 2 or 3 days.
        If the ledger turns out to need a clean up first, that work moves to
        the front and the roadmap slides by 2 to 4 weeks. The gates for that
        are in{" "}
        <Link href="/blog/ai-finance-stack">the CFO&apos;s AI stack</Link>.
      </p>

      <h3>Weeks 3 to 4: rules and a single door into the ledger</h3>
      <p>
        One company workspace, Claude or ChatGPT, on a plan that doesn&apos;t
        train on your data, behind your company login. A separate read only
        user on the ledger for anything automated. A one page policy that
        says which data classes can go in, who approves what an agent
        proposes, and how long the log is kept, which I set at 12 months.
      </p>
      <p>
        This is also when the CFO starts using the workspace personally, 2
        hours a week on real work: a contract summary, a variance note, a
        board question. You can&apos;t run a roadmap for a tool you&apos;ve
        never used. The order I teach it in is in{" "}
        <Link href="/blog/ai-training-for-cfos">AI training for CFOs</Link>,
        and the four rules are in{" "}
        <Link href="/blog/ai-finance-governance">AI governance for finance</Link>.
      </p>

      <h3>Weeks 5 to 8: one agent, one owner, every day</h3>
      <p>
        The bank match goes first because it runs daily and anyone can check
        it. The agent reads the bank feed and open invoices overnight and
        proposes matches. The controller approves or rejects each one before
        9am. Nothing posts without that click.
      </p>
      <p>
        I track two numbers every week: the share of proposals accepted and
        the controller&apos;s hours on matching. In week 5 acceptance is often
        around 70%. By week 8 it should be over 90%, and the hours should be
        down by half or more. If the same mistake shows up twice, I fix the
        rule before going on. The full mechanism is in{" "}
        <Link href="/blog/ai-month-end-close">AI month end close</Link>.
      </p>

      <h3>Weeks 9 to 12: a second agent and the board slide</h3>
      <p>
        Once the bank match has held for 30 days, the FP&amp;A lead gets the
        second one: a first draft of the variance commentary, written from the
        saved queries, never from a spreadsheet someone pasted in. The team
        edits it. They don&apos;t start from a blank page anymore.
      </p>
      <p>
        At week 12 the CFO takes one slide to the board. The baseline from
        week 1, the same numbers today, what it cost, and the next 2 agents
        with a name next to each. For most of my clients those are collections
        and the board pack draft. The build order past that is in{" "}
        <Link href="/blog/ai-agents-for-finance">AI agents for finance</Link>.
      </p>

      <h2>What the 90 days cost</h2>
      <p>
        For a 100 person company the software runs £1,500 to £4,000 a month.
        The bigger cost is time: about 2 hours a week of the CFO, 4 to 6 hours
        a week of the controller in weeks 5 to 8, and 40 to 80 hours of ledger
        clean up if the baseline shows it&apos;s needed. A CEO writing the
        company wide version of this plan will find it in{" "}
        <Link href="/blog/ai-implementation-roadmap-2026-11-30">the 90 day AI implementation roadmap</Link>.
        The CFO version is narrower on purpose. One function, two agents, one
        number.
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
        When I sold my last company, every month end ran on people working
        late and spreadsheets nobody else could follow. Inside one client
        today, the bank match runs at 5am, the live cash runway reaches the
        CFO&apos;s inbox before 7, and the controller clears the day&apos;s
        proposals by 9. None of that started as a company wide AI programme.
        It started with a stopwatch on one close and one agent with one owner.
      </p>

      <h2>What should a CFO do first with AI?</h2>
      <p>{FAQ_FIRST}</p>

      <h2>How long does it take to bring AI into a finance team?</h2>
      <p>{FAQ_LONG}</p>

      <h2>How do I get my finance team to use AI?</h2>
      <p>{FAQ_TEAM}</p>

      <h2>Where I come in</h2>
      <p>
        This is the plan I run inside finance teams and the plan I coach CFOs
        to run themselves. In the first session we build your week 1 baseline
        together, and you leave with the gates and owners for the other 10
        weeks. The map of the whole topic is at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>, what the finance function
        looks like at the end is at{" "}
        <Link href="/ai-native-cfo">the AI-native CFO</Link>, and the sessions
        are at <Link href="/coach">coaching for CFOs</Link>. How many working
        days did your last close take? Start at{" "}
        <Link href="/">meethayat.com</Link> and tell me.
      </p>
    </PageShell>
  );
}
