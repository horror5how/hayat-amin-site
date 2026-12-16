import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-do-i-train-my-finance-team-to-use-ai-2026-12-16";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-16";
const MOD = "2026-12-16";
const TITLE = "How Do I Train My Finance Team to Use AI?";
const DESC =
  "Train a finance team on its own work, not on the tools: one real task per person, 2 hours a week for 8 weeks, ending with an agent drafting that task while the person checks it. A team of 6 spends 96 hours. The role table and the worked sum, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-talk-1.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (London, UK). Hayat Amin builds and runs AI systems for how do i train my finance team to use ai";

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
        height: 858,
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
  "Train your finance team on its own work, not on the tools. Give each person one real task from their week, 2 hours a week for 8 weeks, and finish with an agent drafting that task while they check it. A team of 6 spends 96 hours in total, about 2.5 working weeks.";

const FAQ_HOW_LONG =
  "8 weeks at 2 hours a week per person is the pace I use. Any shorter and nobody gets past prompting. Any longer and month end gets in the way and the habit dies. Don't run the 8 weeks across a year end.";

const FAQ_TOOLS =
  "The one your company already signs in to, approved by whoever owns IT and data. If you're on Microsoft 365, that's usually Copilot. Otherwise a team workspace on Claude or ChatGPT. Learning one tool well on real work beats trying four.";

const FAQ_REPLACE =
  "It's the work that changes first, before the headcount. The person who matched 400 invoices by hand becomes the person who checks the agent's matches and handles the exceptions. That reviewer job needs the training, and it's cheaper to train the people you've got.";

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
        { "@type": "Thing", name: "AI training for finance teams" },
        { "@type": "Thing", name: "AI coach for CFOs", url: `${SITE}/coach` },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "How do I train my finance team to use AI?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "How long does it take to train a finance team on AI?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_HOW_LONG },
        },
        {
          "@type": "Question",
          name: "What AI tools should a finance team learn first?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_TOOLS },
        },
        {
          "@type": "Question",
          name: "Will AI replace people in my finance team?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_REPLACE },
        }],
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      url: PORTRAIT,
      contentUrl: PORTRAIT,
      caption: PORTRAIT_ALT,
      name: "Hayat Amin, London",
      about: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      representativeOfPage: true,
      keywords: "Hayat Amin, AI training for finance teams, AI for CFOs, AI coach for CFOs, CFO who does AI operations, London, UK",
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
        { label: "How Do I Train My Finance Team to Use AI?" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI for CFOs · Updated {MOD}</span>
      <h1>How Do I Train My Finance Team to Use AI?</h1>
      <p className="op-lede">
        Train your finance team on its own work, not on the tools. Give each
        person one real task from their week, 2 hours a week for 8 weeks, and
        finish with an agent drafting that task while they check it. A team of
        6 spends 96 hours in total, about 2.5 working weeks.
      </p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)} This post is for CFOs and
        finance directors at companies of 30 to 500 people who have used AI
        themselves and now need the rest of the team using it.
      </p>

      <h2>In short</h2>
      <ul>
        <li>Each person learns on one task they already do every week, with last month&apos;s real data.</li>
        <li>8 weeks at 2 hours a week. The person ends as the reviewer of the agent&apos;s draft.</li>
        <li>A team of 6 costs 96 hours. If each person gets 2 hours a week back, that pays back in 8 weeks.</li>
      </ul>

      <h2>Why does most finance AI training change nothing?</h2>
      <p>
        Because it&apos;s taught on sample data, in one afternoon, to everyone
        at once. In the{" "}
        <a href="https://www.cfodive.com/news/cfos-ai-adoption-slows-challenges-mount-gartner/805949/" rel="noopener">
          Gartner 2025 survey of 183 finance leaders
        </a>
        , 59% said their teams used AI, yet 91% reported low or moderate
        impact at first. Gartner named data literacy and technical skills, with
        poor data, as the largest obstacles.
      </p>
      <p>
        I see the same thing inside companies. The team sits through a
        prompting session, tries it on a made up invoice, and goes back to the
        spreadsheet on Monday. Nobody owned a task, so nothing moved.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-talk-1.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          London, UK. He trains finance teams on last month&apos;s real work,
          one task per person.
        </figcaption>
      </figure>

      <h2>What should each person in finance learn first?</h2>
      <p>
        One task each, picked from the work they like least. This is the
        table I start from. Move the hours to fit your team.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Role</th>
            <th style={th}>First task to hand to AI</th>
            <th style={th}>Hours over 8 weeks</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Accounts payable</td>
            <td style={td}>Reading invoices and suggesting the nominal code</td>
            <td style={td}>16</td>
          </tr>
          <tr>
            <td style={td}>Credit control</td>
            <td style={td}>Drafting chase emails from the aged debt list</td>
            <td style={td}>16</td>
          </tr>
          <tr>
            <td style={td}>Management accountant</td>
            <td style={td}>First draft of variance commentary</td>
            <td style={td}>16</td>
          </tr>
          <tr>
            <td style={td}>FP&amp;A analyst (planning and forecasting)</td>
            <td style={td}>Checking the forecast against last month&apos;s actuals</td>
            <td style={td}>16</td>
          </tr>
          <tr>
            <td style={tdLast}>Financial controller</td>
            <td style={tdLast}>Writing the rules page and reviewing every draft</td>
            <td style={tdLast}>16 plus 1 hour a week</td>
          </tr>
        </tbody>
      </table>
      <p>
        Now run the sum on your own team. Say 6 people at 2 hours a week for 8
        weeks: 96 hours. At a loaded cost of £60 an hour, that&apos;s £5,760.
        If each person gets back 2 hours a week from week 9, the team gains 12
        hours a week and the 96 hours come back in 8 weeks. Put in your own
        headcount, hourly cost and hours saved.
      </p>

      <h2>How do I run the 8 weeks?</h2>
      <ol>
        <li>Weeks 1 and 2: each person writes their task on one page. It covers what comes in, the rules they follow, what goes out and who checks it. If they can&apos;t write it, the agent can&apos;t do it.</li>
        <li>Weeks 3 to 6: they run the AI on last month&apos;s real data, beside their normal work, and count how often its draft matches theirs.</li>
        <li>Weeks 7 and 8: at 95% agreement, the agent drafts and the person reviews. Below that, they fix the one page and go again.</li>
        <li>From day one, read only data and one approved tool. No payroll, no customer bank details, nothing that can post to the ledger.</li>
        <li>The controller owns the rules page and signs off each handover, as set out in{" "}
          <Link href="/blog/ai-finance-agents-controls">controls for finance agents</Link>.</li>
      </ol>
      <p>
        Your own learning comes first. The order I give CFOs is in{" "}
        <Link href="/blog/ai-training-for-cfos">AI training for CFOs</Link>,
        and the policy page is in{" "}
        <Link href="/blog/ai-finance-governance">AI governance for finance</Link>.
      </p>

      <h2>From Hayat&apos;s operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for
        CFOs who teaches finance leaders how to build AI into finance
        operations. I spent twenty years in the C-suite and had three exits,
        including Cake to American Express and Tripbod to TripAdvisor. Now I
        build and run agent systems inside companies for finance, sales
        pipeline, onboarding and compliance evidence, and I coach CFOs one to
        one.
      </p>
      <p>
        When I train a team, I don&apos;t start with a demo. I sit with the
        credit controller and last month&apos;s aged debt list, and we write
        their chase rules on one page together. By week 8 they&apos;re
        reading the agent&apos;s drafts each morning and fixing the odd one.
        That&apos;s when the rest of the team asks to go next.
      </p>

      <h2>How long does it take to train a finance team on AI?</h2>
      <p>{FAQ_HOW_LONG}</p>

      <h2>What AI tools should a finance team learn first?</h2>
      <p>{FAQ_TOOLS}</p>

      <h2>Will AI replace people in my finance team?</h2>
      <p>{FAQ_REPLACE}</p>

      <h2>Where I come in</h2>
      <p>
        I coach CFOs to run this 8 weeks with their own team, and I build the
        overnight agents that need code. The finance agents are mapped at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>, the role is described at{" "}
        <Link href="/ai-native-cfo">the AI-native CFO</Link>, and one to one
        coaching is at <Link href="/coach">the coach page</Link>. Which
        person on your team would you start with? Tell me at{" "}
        <Link href="/">meethayat.com</Link>.
      </p>

      <h2>About the author</h2>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {CORE_SUMMARY.slice("Hayat Amin".length)}
      </p>
    </PageShell>
  );
}
