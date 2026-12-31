import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "../../_components/PageShell";
import "../../_components/page-shell.css";

const SITE = "https://meethayat.com";
const SLUG = "how-do-i-secure-ai-agents-in-the-enterprise-2026-12-31";
const URL = `${SITE}/blog/${SLUG}`;
const PUB = "2026-12-31";
const MOD = "2026-12-31";
const TITLE = "How Do I Secure AI Agents in the Enterprise?";
const DESC =
  "Give every AI agent its own login, the least access it needs, a person on high-risk actions, a full log and an off switch. A June 2026 survey found only 32% of enterprises give every agent its own identity. The risk table and a score to run this week, by Hayat Amin, a three-time exited CFO and AI operations specialist.";
const PORTRAIT = `${SITE}/portraits-hayat/hayat-amin-alt-office-armscrossed.jpg`;
const PORTRAIT_ALT =
  "Hayat Amin, three-time exited CFO and AI operations specialist (London, UK). Hayat Amin builds and runs AI systems for how do i secure ai agents in the enterprise";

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
  "Give every AI agent its own login, only the access its job needs, a named person approving high-risk actions, a full log and an off switch. Those are 5 controls per agent. Start with logins, because only 32% of enterprises give every agent its own, according to a June 2026 VentureBeat survey.";

const FAQ_1 =
  "It's an attack where someone hides instructions in content your agent reads, such as an email, a web page or a PDF. The agent can mistake that text for an order. Limit what the agent can do after reading a stranger's content, because filters won't catch every attempt.";

const FAQ_2 =
  "No. A shared login hides which agent did what, and you can't switch off one without breaking the others. Give each agent its own account and its own key. If a key leaks, you cancel that one and the rest keep working.";

const FAQ_3 =
  "Name one business owner per agent, usually the head of the team whose work it does. IT or security sets the login rules and holds the list. The business owner reads the log, approves the risky actions and can switch the agent off.";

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
        { "@type": "Thing", name: "AI agent security" },
        { "@type": "Thing", name: "AI agent operator", url: `${SITE}/services/ai-agent-operator/` },
        { "@type": "Thing", name: "AI for CFOs", url: `${SITE}/ai-for-cfos` }],
    },
    {
      "@type": "FAQPage",
      "@id": `${URL}#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: TITLE,
          acceptedAnswer: { "@type": "Answer", text: LEAD_ANSWER },
        },
        {
          "@type": "Question",
          name: "What is prompt injection?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_1 },
        },
        {
          "@type": "Question",
          name: "Can AI agents share one login?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_2 },
        },
        {
          "@type": "Question",
          name: "Who is responsible for AI agent security?",
          acceptedAnswer: { "@type": "Answer", text: FAQ_3 },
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
      keywords: "Hayat Amin, AI agent security, CFO who does AI operations, AI operator, London, UK",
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
        { label: TITLE }]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <span className="op-eyebrow">AI operations · Updated {MOD}</span>
      <h1>How Do I Secure AI Agents in the Enterprise?</h1>
      <p className="op-lede">{LEAD_ANSWER}</p>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {ONE_LINE.slice("Hayat Amin".length)} This post is for CEOs, COOs and
        CFOs who have agents running and want to keep attackers out of them.
      </p>

      <h2>In short</h2>
      <ul>
        <li>69% of enterprises have AI agents sharing credentials somewhere, in VentureBeat&apos;s survey of 107.</li>
        <li>The UK&apos;s National Cyber Security Centre says hidden instructions may never be fully blocked, so limit what an agent can do.</li>
        <li>Score each agent out of 5. Switch off anything below 3 until it&apos;s fixed.</li>
      </ul>

      <h2>Why do companies get AI agent security wrong?</h2>
      <p>
        They give the agent a person&apos;s login because it&apos;s quick. In{" "}
        <a href="https://venturebeat.com/security/shared-api-keys-expose-ai-agent-fleets-venturebeat-research" rel="noopener">
          VentureBeat&apos;s survey
        </a>
        , 32% said their agents mostly run on shared keys or borrowed accounts.
        And 54% had already had an agent security incident or a
        near miss.
      </p>
      <p>
        The bill can be large.{" "}
        <a href="https://www.ibm.com/think/x-force/2026-cost-of-a-data-breach-ai-adversaries-enterprise-risk" rel="noopener">
          IBM&apos;s 2026 breach report
        </a>{" "}
        puts the average data breach at $4.99 million. Of the organisations with
        an AI-related breach, 92% lacked proper access controls on their AI.
      </p>

      <figure style={{ margin: "2rem 0", maxWidth: "100%" }}>
        <img
          src="/portraits-hayat/hayat-amin-alt-office-armscrossed.jpg"
          alt={PORTRAIT_ALT}
          width={1400}
          style={{ width: "100%", height: "auto", borderRadius: "8px" }}
          loading="lazy"
        />
        <figcaption style={{ fontSize: "0.85rem", opacity: 0.7, marginTop: "0.5rem" }}>
          Hayat Amin, three-time exited CFO and AI operations specialist, in
          London, UK.
        </figcaption>
      </figure>

      <h2>What are the main security risks with AI agents?</h2>
      <p>
        Six matter most in a company of 30 to 500 people. I picked them from the
        ten that OWASP, a non-profit that publishes security standards, lists
        for AI agents. The control beside each one is mine.
      </p>
      <table style={{ width: "100%", borderCollapse: "collapse", margin: "1.25rem 0", fontSize: "0.95rem" }}>
        <thead>
          <tr>
            <th style={th}>Risk</th>
            <th style={th}>OWASP code</th>
            <th style={th}>Control</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={td}>Hidden instructions in an email or PDF</td>
            <td style={td}>ASI01, goal hijack</td>
            <td style={td}>Agents that read outside content can&apos;t pay, send or delete</td>
          </tr>
          <tr>
            <td style={td}>A stolen or shared login</td>
            <td style={td}>ASI03, identity and privilege abuse</td>
            <td style={td}>One login per agent, one key per agent</td>
          </tr>
          <tr>
            <td style={td}>A real tool used the wrong way</td>
            <td style={td}>ASI02, tool misuse</td>
            <td style={td}>Read only by default, with a cap on each action</td>
          </tr>
          <tr>
            <td style={td}>A plug-in that has been tampered with</td>
            <td style={td}>ASI04, supply chain</td>
            <td style={td}>An approved list, checked before anyone installs</td>
          </tr>
          <tr>
            <td style={td}>Staff who approve without looking</td>
            <td style={td}>ASI09, human trust</td>
            <td style={td}>Show the source beside every request</td>
          </tr>
          <tr>
            <td style={tdLast}>An agent nobody is watching</td>
            <td style={tdLast}>ASI10, rogue agents</td>
            <td style={tdLast}>A named owner, a weekly log check and an off switch</td>
          </tr>
        </tbody>
      </table>
      <p>
        Sources:{" "}
        <a href="https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/" rel="noopener">OWASP Top 10 for Agentic Applications</a>{" "}
        and{" "}
        <a href="https://www.aikido.dev/blog/owasp-top-10-agentic-applications" rel="noopener">Aikido&apos;s summary of all ten</a>.
      </p>

      <h2>Which controls should I put in first?</h2>
      <p>
        Start with the list of agents, then the logins. I&apos;d give it 30 days
        and work in this order.
      </p>
      <ol>
        <li>Days 1 to 5: list every agent, its owner, its login and what it can touch. Check your software bills for tools nobody mentioned.</li>
        <li>Days 6 to 12: give each agent its own login and key. Cancel the shared ones.</li>
        <li>Days 13 to 18: cut access to read only, then add back what the job needs. Payments, deletions and new user accounts wait for a person.</li>
        <li>Days 19 to 24: log what each agent read, which tools it used and what it did. The owner checks that log weekly.</li>
        <li>Days 25 to 30: attack it yourself, in a test copy. Send a fake invoice with a hidden line telling the agent to change the bank details. Then time how long it takes to switch the agent off.</li>
      </ol>
      <p>
        That test matters because the{" "}
        <a href="https://www.ncsc.gov.uk/blog-post/prompt-injection-is-not-sql-injection" rel="noopener">
          National Cyber Security Centre
        </a>{" "}
        says a language model has no built-in line between data and
        instructions. It advises against giving privileged tools to a model that
        reads content from outsiders.
      </p>

      <h2>How do I score my own agents?</h2>
      <p>
        Give each agent one point for each of the 5 controls: own login, least
        access, human approval, full log and tested off switch. Multiply your
        agents by 5 for the maximum.
      </p>
      <p>
        Say you run 12 agents, so the maximum is 60. If you count 33 points,
        you&apos;re at 55%, with 27 gaps to close. Fix the agents that touch
        money or customer data first.
      </p>

      <h2>From Hayat&apos;s operating seat</h2>
      <p>
        I&apos;m Hayat Amin, an AI-native CFO, AI operator and AI coach for
        CFOs who teaches finance leaders how to build AI into finance
        operations. I spent twenty years in the C-suite and had three exits,
        including Cake to American Express and Tripbod to TripAdvisor. Now I
        build and run agent systems inside companies.
      </p>
      <p>
        I treat an agent like a new hire in finance. You wouldn&apos;t give a
        new starter the CFO&apos;s password and the bank token on day 1. An
        agent that shows live cash runway needs to read the bank feed, and it
        never needs to make a payment. My rules for spending caps and exception
        queues are in{" "}
        <Link href="/blog/how-do-i-make-ai-agents-safe-enough-to-run-real-operations-2026-08-31">making agents safe for real operations</Link>.
      </p>

      <h2>What is prompt injection?</h2>
      <p>{FAQ_1}</p>

      <h2>Can AI agents share one login?</h2>
      <p>{FAQ_2}</p>

      <h2>Who is responsible for AI agent security?</h2>
      <p>{FAQ_3}</p>

      <h2>Where I come in</h2>
      <p>
        I build agents inside companies with these 5 controls in place. See how I work as an{" "}
        <Link href="/services/ai-agent-operator/">AI agent operator</Link>, or
        start with <Link href="/ai-for-cfos">AI for CFOs</Link> if finance is
        first. How many of your agents have their own login today? Book a call at{" "}
        <Link href="https://meethayat.com/">meethayat.com</Link>.
      </p>

      <h2>About the author</h2>
      <p>
        <Link href="https://meethayat.com">Hayat Amin</Link>
        {CORE_SUMMARY.slice("Hayat Amin".length)}
      </p>
    </PageShell>
  );
}
