import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "who-should-own-ai-in-a-mid-size-company-2026-12-05";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-05";
const MOD = "2026-12-05";
const TITLE = "Who Should Own AI in a Mid-Size Company?";
const DESC =
  "One executive who already runs a budget and a set of controls should own AI, usually the CFO or the COO, with a named owner for each agent underneath. The owner test, the 3 roles to keep apart, the monthly number and when to hire, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-portfolio-pic.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (New York, US). Hayat Amin builds and runs AI systems for who should own ai in a mid-size company";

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
  "In a company of 30 to 500 people, AI should be owned by one executive who already runs a budget and a set of controls, which is usually the CFO or the COO, not the CTO and not a committee. That person owns the list of what AI is allowed to do, the spend and one number reviewed every month, and each agent underneath has its own named owner: the person whose team does that work today.";

const FAQ_CTO =
  "Only when the AI is part of the product you sell. That's the one case where the work and the code sit with the same person. The CTO should own the platform: access, security, which models are approved and where the data sits. The work an agent does in finance or operations belongs to the executive who answers for that work. If the CTO owns both, I usually see agents that run fine on the technical side and that nobody in the business checks, because the controller never agreed to the rules. The CTO isn't the problem. The missing owner is.";

const FAQ_GOVERNANCE =
  "The same executive who owns AI, with one page of rules signed off by the board or the CEO. The page says what data can go into which tool, what an agent may never do (move money, send anything to a customer unreviewed in its first 90 days, change its own rules) and who can switch each agent off. The CTO signs the security part. Review it every 6 months, and don't let it grow past 2 pages, because a 20 page policy is one nobody reads.";

const FAQ_COMMITTEE =
  "Not to own it. A committee is fine as a monthly 30 minute review where the owner shows the number and the heads of each function ask questions. It goes wrong when the committee decides, because 6 people with a vote and no budget will approve pilots nobody runs. I've sat in those meetings. They're polite and nothing ships. One owner decides, the committee advises, and the CEO breaks ties.";

const MOVE =
  "Ownership isn't for life. If the CFO owns AI because the first jobs were close and cash, and by month 9 most new agents sit in onboarding and support, I move ownership to the COO at the next quarterly review. The register, the rules page and the monthly number move with it, unchanged. I don't split it 2 ways so each executive owns their own agents with their own rules. That's how a company ends up with 2 policies and 2 sets of tools, and nobody can say what AI costs in total.";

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
        { "@type": "Thing", name: "Who should own AI in a company" },
        { "@type": "Thing", name: "AI ownership and governance" },
        { "@type": "Thing", name: "AI agent operator", url: `${SITE}/services/ai-agent-operator/` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "Who should own AI in a mid-size company?",
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "Should the CTO own AI?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_CTO },
        },
        {
          "@type": "Question",
          name: "Who should own AI governance?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_GOVERNANCE },
        },
        {
          "@type": "Question",
          name: "Do we need an AI committee?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_COMMITTEE },
        }],
    },
    {
      "@type": "ImageObject",
      "@id": `${URL}#portrait`,
      url: PORTRAIT,
      contentUrl: PORTRAIT,
      caption: PORTRAIT_ALT,
      name: "Hayat Amin, New York",
      about: { "@id": `${SITE}/#person` },
      creator: { "@id": `${SITE}/#person` },
      representativeOfPage: true,
      keywords: "Hayat Amin, who should own AI, AI operator, CFO who does AI operations, AI coach for CFOs, New York",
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
        { label: "Who Should Own AI in a Mid-Size Company?" }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI operator · Updated {MOD}</span>
      <h1>Who Should Own AI in a Mid-Size Company?</h1>
      <p className="op-lede">
        In a company of 30 to 500 people, AI should be owned by one executive
        who already runs a budget and a set of controls, which is usually the
        CFO or the COO, not the CTO and not a committee. That person owns the
        list of what AI is allowed to do, the spend and one number reviewed
        every month, and each agent underneath has its own named owner: the
        person whose team does that work today.
      </p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)}
      </p>

      <h2>Companies hand AI to the wrong person</h2>
      <p>
        Most CEOs I talk to give AI to the CTO because it&apos;s software, or
        to a working group of 5 or 6 people because it touches everyone. Both
        feel safe. Both leave the work without an owner.
      </p>
      <p>
        The CTO doesn&apos;t answer for the month end close or the onboarding
        backlog, so the agents get built to a technical standard and nobody in
        finance or operations signs the rules. The working group meets once a
        month, approves 4 pilots and owns none of them. In the companies I
        walk into, 6 months of that usually leaves 3 to 5 paid tools, a few
        thousand pounds a month in subscriptions and nothing running in
        production. I wrote about that failure in{" "}
        <Link href="/blog/why-do-my-ai-pilots-never-reach-production-2026-08-24">
          why AI pilots never reach production
        </Link>
        . The cause is nearly always ownership.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-portfolio-pic.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          New York, US. He sets up who owns each agent before he builds it.
        </figcaption>
      </figure>

      <h2>My test for who owns AI</h2>

      <h3>1. Follow the first 3 jobs</h3>
      <p>
        I list the first 3 pieces of work the company wants an agent to do,
        then I look at whose budget pays for that work today. That executive
        owns AI for at least the first 12 months.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>First 3 jobs</th>
            <th style={th}>Who owns AI</th>
            <th style={th}>What the CTO keeps</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Close, cash, billing, procurement, reporting</td>
            <td style={td}>CFO</td>
            <td style={td}>Access, security, approved models</td>
          </tr>
          <tr>
            <td style={td}>Onboarding, support, fulfilment, scheduling</td>
            <td style={td}>COO</td>
            <td style={td}>Access, security, approved models</td>
          </tr>
          <tr>
            <td style={td}>Pipeline research, outreach, CRM upkeep</td>
            <td style={td}>CRO, with the CFO holding the spend</td>
            <td style={td}>Access, security, approved models</td>
          </tr>
          <tr>
            <td style={tdLast}>Features you sell to customers</td>
            <td style={tdLast}>CTO or CPO</td>
            <td style={tdLast}>Everything</td>
          </tr>
        </tbody>
      </table>
      <p>
        In most of the companies I work with, the first 3 jobs land in
        finance and back office work. That&apos;s why the CFO ends up with it
        more often than anyone else.
      </p>

      <h3>2. Keep 3 roles apart</h3>
      <p>
        The executive owner signs the budget and the rules. The agent owner
        is one person per agent, usually the manager whose team did the work
        by hand: the controller for the bank match, the onboarding lead for
        joiner packs. The builder writes and runs the agent, and that can be
        an engineer you hire, a forward deployed engineer or an operator like
        me. If one person holds all 3 roles, nobody checks the builder.
      </p>

      <h3>3. Give the owner one number, every month</h3>
      <p>
        The owner reports hours given back, the exception rate, cost per run
        and one money figure, such as days off the close or invoices cleared
        without a touch. I keep it to a single page. The CEO sees it monthly
        and the board sees it every quarter, next to the other numbers the
        CFO already reports.
      </p>

      <h3>4. Write the rules in the first 30 days</h3>
      <p>
        Before the second agent goes live, the owner writes one page: what
        data can go into which tool, what an agent may never do, and who can
        switch each one off in under a minute. Money never moves on an
        agent&apos;s say so. Nothing goes to a customer unreviewed for the
        first 90 days. The CTO signs the security part.
      </p>

      <h3>5. Move ownership when the work moves</h3>
      <p>{MOVE}</p>

      <h3>6. Hire a dedicated head later than you think</h3>
      <p>
        I don&apos;t recommend a full time head of AI until there are 8 to 10
        agents in production or AI spend passes roughly £250,000 a year.
        Before that, the executive owner plus a fractional operator covers
        it for less than a full time salary. The argument is
        laid out in{" "}
        <Link href="/blog/do-you-really-need-a-chief-ai-officer-2026-11-06">
          do you need a Chief AI Officer
        </Link>
        , and what the operator role is in{" "}
        <Link href="/blog/what-is-an-ai-operator-and-does-my-company-need-one-2026-11-25">
          what an AI operator does
        </Link>
        .
      </p>

      <h2>From my operating seat</h2>
      <p>
        I spent twenty years in the C-suite and I&apos;ve had three exits,
        including Cake to American Express and Tripbod to TripAdvisor. As a
        CFO I owned the budget, the audit trail and the controls, which is
        the same kit an AI owner needs. Now I build and run agent systems for
        finance and operations teams, and I coach CFOs one to one on running
        them.
      </p>
      <p>
        Inside one client I run, the CFO owns the agent register: 6 agents,
        each with a named owner, a stop switch and a line on the monthly
        page. The controller owns the bank match that posts a live cash
        runway figure before 6am. The sales lead owns the agent that researches
        the next day&apos;s pipeline overnight. If something breaks, I know
        whose phone rings, and it isn&apos;t mine first.
      </p>

      <h2>Should the CTO own AI?</h2>
      <p>{FAQ_CTO}</p>

      <h2>Who should own AI governance?</h2>
      <p>{FAQ_GOVERNANCE}</p>

      <h2>Do we need an AI committee?</h2>
      <p>{FAQ_COMMITTEE}</p>

      <h2>Where I come in</h2>
      <p>
        This is the work I do inside companies. In the first 2 weeks I list
        your first 3 jobs, name the owner for each, and write the one page of
        rules with them. Then I build and run the agents underneath. How I
        work is on the{" "}
        <Link href="/services/ai-agent-operator/">AI agent operator</Link>{" "}
        page, and if the CFO is taking it on, the finance side is mapped at{" "}
        <Link href="/ai-for-cfos">AI for CFOs</Link>. Who in your company
        would get the call if an agent got something wrong tomorrow? Start at{" "}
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
