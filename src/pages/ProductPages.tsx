import ProjectPage, { LegacyProjectPage, type ProjectPageData } from "@/components/alfie-platform/ProjectPage";
import gradHero from "@/assets/grad-hero.jpg";
import gradAuroraPink from "@/assets/grad-aurora-pink.jpg";
import gradAuroraMint from "@/assets/grad-aurora-mint.jpg";
import gradSunset from "@/assets/grad-sunset.jpg";
import gradSoft from "@/assets/grad-soft.jpg";
import gradWavePink from "@/assets/grad-wave-pink.jpg";
import dashboard from "@/assets/photos/dashboard.jpg";
import analyticsLaptop from "@/assets/photos/analytics-laptop.jpg";
import taxDocs from "@/assets/photos/tax-docs.jpg";
import teamTable from "@/assets/photos/team-table.jpg";
import teamOverhead from "@/assets/photos/team-overhead.jpg";
import planning from "@/assets/photos/planning.jpg";
import checklist from "@/assets/photos/checklist.jpg";
import signing from "@/assets/photos/signing.jpg";
import papers from "@/assets/photos/papers.jpg";
import codeDark from "@/assets/photos/code-dark.jpg";
import engineer from "@/assets/photos/engineer.jpg";
import towers from "@/assets/photos/towers.jpg";

/* The four product capabilities as project pages. Product in the
   navigation is Intelligence, Assistant, Actions and Platform. */

export const intelligence: ProjectPageData = {
  status: "In development",
  disciplines: "Reading, Reasoning, Forecasting",
  titleWhite: "Intelligence",
  titleGrey: "that reads the whole picture.",
  heroImage: gradHero,
  heroCaption: "Alfie Intelligence",
  lead: "Alfie reads across ledgers, claims, policies, bank feeds and documents, and reasons over all of it at once. Not one system at a time. The whole financial picture, in context.",
  leadGrey: "The core every product line runs on.",
  metadata: [
    { label: "Reads", value: "Ledgers, claims, policies, documents" },
    { label: "Produces", value: "Findings, forecasts, explanations" },
    { label: "Evidence", value: "Attached to every finding" },
    { label: "Status", value: "In development" },
  ],
  sections: [
    {
      heading: "What it reads",
      lead: "Financial information rarely lives in one place.",
      body: "Transactions in the ledger, approvals in email, terms in a contract, history in a spreadsheet. Alfie connects these sources and understands them together, so a payment is read against the approval that authorized it and a balance against the activity that produced it. Context is the product.",
      image: dashboard,
      imageAlt: "Financial dashboard on a screen",
      caption: "Reading across systems",
      layout: "offset",
    },
    {
      heading: "How it reasons",
      lead: "Patterns a person would find, found at machine scale.",
      body: "Alfie reconciles, compares and forecasts across entities, currencies and periods. It surfaces what does not fit: the duplicate payment, the reserve that no longer matches the evidence, the contract awarded just under a threshold. Each finding arrives as an exception pattern with the supporting records side by side, never as a conclusion about intent.",
      image: gradWavePink,
      caption: "Reasoning in context",
      layout: "pair",
      pairImage: analyticsLaptop,
    },
    {
      heading: "Evidence first",
      lead: "Every answer can show its work.",
      body: "Findings carry their sources: the document, the transaction, the line item. A reviewer can trace any number back to where it came from without asking Alfie to explain itself twice. That traceability is what makes the intelligence usable in regulated work, and what separates it from a summary.",
      image: taxDocs,
      imageAlt: "Financial documents and a calculator",
      caption: "Traceable to the source",
      layout: "full",
    },
  ],
  related: [
    { label: "Assistant", to: "/assistant" },
    { label: "Actions", to: "/actions" },
    { label: "Platform", to: "/platform" },
  ],
};

export const assistant: ProjectPageData = {
  status: "In development",
  disciplines: "Conversation, Guidance, Answers",
  titleWhite: "Assistant",
  titleGrey: "ask, in plain language.",
  heroImage: teamTable,
  heroCaption: "Alfie Assistant",
  lead: "Conversational financial intelligence for customers, employees and finance teams. Ask what changed, why it changed, and what to do next, and get an answer grounded in the records, not a guess.",
  leadGrey: "The same intelligence, in conversation.",
  metadata: [
    { label: "For", value: "Customers, employees, finance teams" },
    { label: "Answers", value: "Grounded in your records" },
    { label: "Tone", value: "Plain language, no jargon" },
    { label: "Status", value: "In development" },
  ],
  sections: [
    {
      heading: "Ask anything financial",
      lead: "Questions people actually ask.",
      body: "Why is cash down this month. Which invoices are still open. What happens if we delay this payment. The Assistant answers from the same connected context Intelligence reads, with figures that match the systems underneath and sources attached when the answer matters.",
      image: gradSoft,
      caption: "Alfie Assistant",
      layout: "offset",
    },
    {
      heading: "For every team",
      lead: "One assistant, many seats.",
      body: "A customer checking their money, an adjuster reviewing a claim, a controller closing the month. Each sees the conversation appropriate to their role and permissions, in the product they already use. The Assistant does not replace the workspace. It makes the workspace answer back.",
      image: teamOverhead,
      imageAlt: "A team working together at a table",
      caption: "In the tools people already use",
      layout: "full",
    },
    {
      heading: "Guidance, not just answers",
      lead: "From explanation to next step.",
      body: "When a question needs action, the Assistant prepares it: the transfer, the review, the report. Prepared work goes to a person for approval through Actions, so conversation never becomes unauthorized execution. Helpful, and held to account.",
      image: gradAuroraMint,
      caption: "Prepared for approval",
      layout: "pair",
      pairImage: planning,
    },
  ],
  related: [
    { label: "Intelligence", to: "/intelligence" },
    { label: "Actions", to: "/actions" },
    { label: "Platform", to: "/platform" },
  ],
};

const actions: ProjectPageData = {
  status: "In development",
  disciplines: "Prepared work, Approval, Execution",
  titleWhite: "Actions",
  titleGrey: "prepared work, human approval.",
  heroImage: gradSunset,
  heroCaption: "Alfie Actions",
  lead: "Intelligence is only useful when it can move work forward. Actions turns findings into prepared work: journal entries, reviews, reports and payments, routed to a person for approval, then executed in authorized workflows.",
  leadGrey: "Nothing executes without a person.",
  metadata: [
    { label: "Prepares", value: "Entries, reviews, reports, payments" },
    { label: "Approval", value: "Always a person" },
    { label: "Execution", value: "Authorized workflows only" },
    { label: "Record", value: "Full audit trail" },
  ],
  sections: [
    {
      heading: "Prepared, not improvised",
      lead: "The work arrives ready to approve.",
      body: "A reconciliation with the matching done. A journal entry with its evidence attached. A briefing note drafted from the records. Alfie does the assembling that consumes finance teams, and presents it in the form a reviewer expects, so approval is a judgment, not a reconstruction.",
      image: checklist,
      imageAlt: "A checklist being worked through by hand",
      caption: "Ready for review",
      layout: "offset",
    },
    {
      heading: "Human approval",
      lead: "People decide. Alfie prepares.",
      body: "Every action carries who prepared it, what evidence supports it, and who approved it. Permissions decide who can approve what, and thresholds route larger items to senior reviewers automatically. The human stays in command of the money. That is the design, not a limitation.",
      image: signing,
      imageAlt: "A document being signed",
      caption: "Approved by a person",
      layout: "full",
    },
    {
      heading: "An audit trail by default",
      lead: "If it happened, it is on the record.",
      body: "Prepared, approved, executed, reversed: each step is recorded with its evidence and its people. Auditors and regulators see the same trail the team saw, which turns month-end questions and year-end audits into lookups instead of investigations.",
      image: gradAuroraPink,
      caption: "On the record",
      layout: "pair",
      pairImage: papers,
    },
  ],
  related: [
    { label: "Intelligence", to: "/intelligence" },
    { label: "Assistant", to: "/assistant" },
    { label: "Platform", to: "/platform" },
  ],
};

const platform: ProjectPageData = {
  status: "In development",
  disciplines: "APIs, SDKs, Integrations",
  titleWhite: "Platform",
  titleGrey: "build on the same understanding.",
  heroImage: codeDark,
  heroCaption: "Alfie Platform",
  lead: "APIs, SDKs and integrations that put Alfie's financial understanding inside your own products. The same core that runs our insurance and enterprise finance workspaces, available to build on.",
  leadGrey: "For product and engineering teams.",
  metadata: [
    { label: "Interfaces", value: "APIs and SDKs" },
    { label: "Connects", value: "Ledgers, banks, documents, workflows" },
    { label: "Deployment", value: "Models for regulated environments" },
    { label: "Status", value: "In development" },
  ],
  sections: [
    {
      heading: "APIs and SDKs",
      lead: "Financial intelligence as an interface.",
      body: "Categorization, reconciliation, reasoning, forecasting and conversation, exposed as clean interfaces with predictable behaviour. Build a smarter banking app, a claims flow that reads its own evidence, or a finance tool that answers questions, without assembling the data and modelling infrastructure from scratch.",
      image: gradHero,
      caption: "Alfie Platform",
      layout: "offset",
    },
    {
      heading: "Integrations",
      lead: "Above the systems you already run.",
      body: "Alfie connects to the ledgers, policy administration systems, banks and document stores an organization already operates. It does not ask you to migrate to a new system of record. It reads across the ones you have and writes back only through authorized workflows.",
      image: engineer,
      imageAlt: "An engineer working across screens",
      caption: "Connected, not migrated",
      layout: "full",
    },
    {
      heading: "Deployment",
      lead: "Built for regulated environments.",
      body: "Access controls, data residency options and audit trails appropriate to financial institutions and the public sector, including Canadian residency and English and French operation. Deployment models are designed with the controls your regulators expect, from the start rather than as an afterthought.",
      image: gradSoft,
      caption: "Regulated by design",
      layout: "pair",
      pairImage: towers,
    },
  ],
  related: [
    { label: "Intelligence", to: "/intelligence" },
    { label: "Assistant", to: "/assistant" },
    { label: "Actions", to: "/actions" },
    { label: "Developers", to: "/developers" },
  ],
};

export function IntelligencePage() {
  return <ProjectPage data={intelligence} />;
}
export function AssistantPage() {
  return <LegacyProjectPage data={assistant} />;
}
export function ActionsPage() {
  return <LegacyProjectPage data={actions} />;
}
export function PlatformPage() {
  return <LegacyProjectPage data={platform} />;
}
