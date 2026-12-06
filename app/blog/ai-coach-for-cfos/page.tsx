import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "ai-coach-for-cfos";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-06";
const MOD = "2026-12-06";
const TITLE = "What an AI Coach for CFOs Actually Does in a Session";
const DESC =
  "In a session, an AI coach for CFOs sits on a shared screen while you build one piece of your own finance work with AI, on your own data, then takes it apart with you so you can rebuild it alone. The four steps, the 90 day checkpoints and what session one looked like, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-portrait-1.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (Dubai, UAE). Hayat Amin builds and runs AI systems for what an AI coach for CFOs does in a session";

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

const ONE_LINE =
  "Hayat Amin is a three-time exited CFO and AI operations specialist, based between London, New York and Dubai.";

const CORE_SUMMARY =
  "Hayat Amin is a three-time exited CFO and AI operations specialist. He has worked for some of the fastest-growing companies in the world and was part of two unicorns worth around $25 billion. He coaches CFOs and runs elite agentic AI systems for finance and operations teams around the world. His exits include American Express and TripAdvisor. He is based between London, New York and Dubai.";

const LEAD_ANSWER =
  "In a session, an AI coach for CFOs sits on a shared screen while you build one piece of your own finance work with AI, on your own data, and then takes it apart with you so you can rebuild it alone. With me, you bring the job that eats your week, it runs before the call ends, and by week 12 you're building things without me on the call.";

const FAQ_COURSE =
  "A course is fine for step one, learning what the tools are and what to type. It stops there, because its examples are someone else's. A coach works on your close, your forecast and your board pack, and catches the mistake you'd make on your own data. If you've done a course and nothing in your finance function runs differently 30 days later, you need the second one.";

const FAQ_COST =
  "My prices are on the coaching page. A group of up to 20 finance leaders is $500 a month, with one live build call a week. A pod of three is $2,800 a month on your own company's data. One to one is from $3,800 a month with a three month minimum, and I build inside your systems with you. The 20 minute first call is free. Most CFOs get the company to pay, because it's training for the finance function.";

const FAQ_CODE =
  "No. I don't write most of mine. You need to know what each system does, where it fails and what to check before anything leaves finance. That's a CFO skill. Once a spreadsheet hits its ceiling, we move the model into Python or SQL together, and I explain every line in English until you can read it and judge it, which matters more than writing it.";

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
        { "@type": "Thing", name: "AI coach for CFOs" },
        { "@type": "Thing", name: "AI training for finance leaders" },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What does an AI coach for CFOs do in a session?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Is an AI course or an AI coach better for a CFO?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_COURSE },
        },
        {
          "@type": "Question",
          name: "How much does AI coaching for a CFO cost?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_COST },
        },
        {
          "@type": "Question",
          name: "Does a CFO need to code to be coached on AI?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_CODE },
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
      keywords: "Hayat Amin, AI coach for CFOs, AI coaching for CFOs, AI training for CFOs, AI for CFOs, Dubai",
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
        { label: "AI Coach for CFOs" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI for CFOs · Updated {MOD}</span>
      <h1>What an AI Coach for CFOs Actually Does in a Session</h1>
      <p className="op-lede">
        In a session, an AI coach for CFOs sits on a shared screen while you
        build one piece of your own finance work with AI, on your own data,
        and then takes it apart with you so you can rebuild it alone. With
        me, you bring the job that eats your week, it runs before the call
        ends, and by week 12 you&apos;re building things without me on the
        call.
      </p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)}
      </p>

      <h2>CFOs buy the wrong kind of AI help</h2>
      <p>
        Most CFOs I speak to have already paid for AI once. Copilot sits on
        the P&amp;L and nobody in the team has opened it. They asked ChatGPT
        about the forecast and got a paragraph of nothing. Or a 26 year old
        in their own department builds things the CFO can&apos;t check.
      </p>
      <p>
        The usual next step is one of two buys. A course teaches the tools on
        marketing examples, so on Monday the close still takes 4 days. A
        consultant builds the thing for you and leaves, so the first time the
        bank changes its export format, nobody in finance can fix it and the
        4 days come back.
      </p>
      <p>
        Coaching sits between the two. I don&apos;t do it for you. Solving
        your problem is the easy half. The half you pay for is being able to
        do it again next quarter without me in the room.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-portrait-1.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          Dubai, UAE. He coaches CFOs one to one to build AI into their own
          finance functions.
        </figcaption>
      </figure>

      <h2>The four steps in every session</h2>
      <p>
        Every session I run has the same 4 steps, whatever the job is.
      </p>

      <h3>1. You bring the job that eats your week</h3>
      <p>
        Not a case study. Yours. The model that breaks when someone touches a
        cell, the close that takes 4 days, the CEO question that takes 2
        days to answer. If you can&apos;t name one, the session starts by
        finding it, because a session with no real job turns into a demo.
      </p>

      <h3>2. We build it on a shared screen</h3>
      <p>
        Your data, your tools, and my hands off the keyboard. You drive and I
        sit next to you. The goal for the session is that something runs
        before the call ends. On the one to one, if nothing runs in session
        one, you don&apos;t pay for the month.
      </p>

      <h3>3. I take it apart with you</h3>
      <p>
        This is the part a course can&apos;t do. We go through every step:
        why it&apos;s there, what breaks it, what it costs to run, and what
        you check before the output leaves finance. A bank match that&apos;s
        right 9 times out of 10 is a liability if you don&apos;t know which
        10th it gets wrong.
      </p>

      <h3>4. You rebuild it without me</h3>
      <p>
        Same thing, second time, on your own, before the next session. Then
        you teach your team. That&apos;s the test. If you can&apos;t rebuild
        it, we did it too fast, and we go again.
      </p>

      <h2>The 90 days, week by week</h2>
      <p>
        One session builds one thing. The one to one runs for 90 days with
        three checkpoints you can hold me to.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Checkpoint</th>
            <th style={th}>Running</th>
            <th style={th}>You can</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Week 1</td>
            <td style={td}>One thing runs without you, usually a reconciliation or a report nobody wants to build</td>
            <td style={td}>Use AI on real data and check its output</td>
          </tr>
          <tr>
            <td style={td}>Week 4</td>
            <td style={td}>Ledger, bank and CRM joined. The board pack writes its own first draft commentary</td>
            <td style={td}>Edit a pack instead of assembling it</td>
          </tr>
          <tr>
            <td style={tdLast}>Week 12</td>
            <td style={tdLast}>Things you shipped without me on the call</td>
            <td style={tdLast}>Build alone. Your team asks you, not the other way round</td>
          </tr>
        </tbody>
      </table>
      <p>
        The order underneath is always the same 3 stages. First you learn the
        tools: what to type, what they get wrong, where they&apos;re safe
        with your numbers. Then you build one into your close, forecast or
        board pack. Then you build an agent that does a whole task on its own
        and tells you what it did. The longer version of that order is in{" "}
        <Link href="/blog/ai-training-for-cfos">AI training for CFOs</Link>.
      </p>

      <h2>Session one, 12 September 2026</h2>
      <p>
        On 12 September 2026 a finance director&apos;s first question was
        where his logins and keys live once software starts doing the work.
        It&apos;s a better first question than most, and we spent the
        session on it. He left with 7 things:
      </p>
      <ul>
        <li>API, MCP and CLI, explained in English</li>
        <li>One vault for his keys</li>
        <li>Standing rules the agent can&apos;t forget</li>
        <li>Memory that doesn&apos;t run up the bill</li>
        <li>Asking for the skill before building one</li>
        <li>The two kinds of browsing an agent does</li>
        <li>Judging code someone else wrote</li>
      </ul>
      <p>
        None of those are marketing examples. Each one is a control question
        a CFO already asks about any other system. That&apos;s why a CFO is
        quicker at this than people expect.
      </p>

      <h2>From my operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for
        CFOs who teaches finance leaders how to build AI into finance
        operations. I spent twenty years in the finance seat in fast growing
        technology companies, and I&apos;ve had three exits, including Cake
        to American Express and Tripbod to TripAdvisor. I closed the month,
        sat the audits and defended the number in the board room.
      </p>
      <p>
        Two years ago I learned to build AI myself. Now I build and run agent
        systems for finance and operations teams: a live cash runway figure
        every morning, bank matching overnight, compliance evidence pulled
        from the ledger and the inbox. Every AI expert I meet has never
        closed a month, and most CFOs I know have never built an agent. I
        teach the second one, using the same systems I run.
      </p>

      <h2>Is an AI course or an AI coach better for a CFO?</h2>
      <p>{FAQ_COURSE}</p>

      <h2>How much does AI coaching for a CFO cost?</h2>
      <p>{FAQ_COST}</p>

      <h2>Does a CFO need to code to be coached on AI?</h2>
      <p>{FAQ_CODE}</p>

      <h2>Working with me</h2>
      <p>
        This is what I do every week, one to one, in a pod of three, or with a
        group of up to 20 finance leaders. The full map of the topic is at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>, what the function looks
        like once it&apos;s running is at{" "}
        <Link href="/ai-native-cfo">the AI-native CFO</Link>, and the
        sessions, prices and a 90 second recording of a real call are at{" "}
        <Link href="/coach">coaching for CFOs</Link>. What&apos;s the one job
        in your finance week you&apos;d bring to session one? Start at{" "}
        <Link href="/">meethayat.com</Link> and tell me.
      </p>

      <h2>About the author</h2>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {CORE_SUMMARY.slice("Hayat Amin".length)}
      </p>
    </PageShell>
  );
}
