import ProjectPage, { LegacyProjectPage, type ProjectPageData } from "@/components/alfie-platform/ProjectPage";
import gradHero from "@/assets/grad-hero.jpg";
import gradAuroraPink from "@/assets/grad-aurora-pink.jpg";
import gradAuroraMint from "@/assets/grad-aurora-mint.jpg";
import gradSunset from "@/assets/grad-sunset.jpg";
import gradSoft from "@/assets/grad-soft.jpg";
import gradWavePink from "@/assets/grad-wave-pink.jpg";
import houseKeys from "@/assets/photos/house-keys.jpg";
import signing from "@/assets/photos/signing.jpg";
import handshake from "@/assets/photos/handshake.jpg";
import planning from "@/assets/photos/planning.jpg";
import construction from "@/assets/photos/construction.jpg";
import blueprint from "@/assets/photos/blueprint.jpg";
import cityStreet from "@/assets/photos/city-street.jpg";
import papers from "@/assets/photos/papers.jpg";
import cityAerial from "@/assets/photos/city-aerial.jpg";
import towers from "@/assets/photos/towers.jpg";
import skyline from "@/assets/photos/skyline.jpg";

/* The four solutions as project pages, one per product line and
   market Alfie serves. */

export const insurance: ProjectPageData = {
  status: "Built, in development",
  disciplines: "Claims, Underwriting, Policy, Actuarial",
  titleWhite: "Insurance",
  titleGrey: "a workspace for the whole insurer.",
  heroImage: gradAuroraPink,
  heroCaption: "Alfie for insurance",
  lead: "Claims, underwriting, policy, pricing and actuarial, finance and reporting in one workspace, above the systems an insurer already runs. Alfie reads across them and flags what needs a person.",
  leadGrey: "Our first product line.",
  metadata: [
    { label: "Built for", value: "Insurers and mutuals" },
    { label: "Workspace", value: "Claims to actuarial, one place" },
    { label: "Works with", value: "Policy admin, claims, finance systems" },
    { label: "Status", value: "Built, in development" },
  ],
  sections: [
    {
      heading: "Claims",
      lead: "Every claim, read against its evidence.",
      body: "Alfie compares what was approved with what was paid, reads the documents behind a claim, and surfaces the mismatches a reviewer should see: a payment against a different approval, a reserve drifting from the evidence, a file waiting too long. Flagged with the records attached, never silently corrected.",
      image: houseKeys,
      imageAlt: "House keys beside a model home",
      caption: "Claims with evidence attached",
      layout: "offset",
    },
    {
      heading: "Underwriting and policy",
      lead: "Decisions on current information.",
      body: "Submissions, renewals and endorsements reviewed against financial statements, documents and history in context. Alfie extracts what matters, identifies patterns across a book, and prepares the review so underwriters spend their judgment where it counts, with an auditable record of why.",
      image: signing,
      imageAlt: "A policy document being signed",
      caption: "Underwriting in context",
      layout: "full",
    },
    {
      heading: "Pricing, actuarial, finance",
      lead: "The numbers behind the promise.",
      body: "Pricing and actuarial work, reinsurance, finance and reporting share the same workspace and the same understanding. Loss ratios, combined ratios and reserves are read alongside the claims and policies that produce them, so the story and the arithmetic stay in agreement.",
      image: gradWavePink,
      caption: "One workspace, one picture",
      layout: "pair",
      pairImage: handshake,
    },
  ],
  related: [
    { label: "Enterprise Finance", to: "/enterprise-finance" },
    { label: "Government", to: "/government" },
    { label: "Financial Institutions", to: "/financial-institutions" },
  ],
};

export const enterpriseFinance: ProjectPageData = {
  status: "Built, in development",
  disciplines: "Close, Reconciliation, Treasury, Planning",
  titleWhite: "Enterprise Finance",
  titleGrey: "the CFO office, above the ledger.",
  heroImage: gradAuroraMint,
  heroCaption: "Alfie for enterprise finance",
  lead: "Close, reconciliations, payables, receivables, treasury, planning and reporting across entities, currencies and systems. The CFO office workspace is the primary dashboard, with focused industry packs on top of the same core.",
  leadGrey: "It does not replace the ERP. It makes the team above it faster.",
  metadata: [
    { label: "Built for", value: "CFO offices and finance teams" },
    { label: "Workspace", value: "Close to reporting, one place" },
    { label: "Works with", value: "ERP, banks, billing, spreadsheets" },
    { label: "Status", value: "Built, in development" },
  ],
  sections: [
    {
      heading: "Close and reconciliation",
      lead: "The month ends sooner, with fewer surprises.",
      body: "Alfie auto-matches what it can, prepares the journal entries it cannot, and keeps a queue of exceptions with evidence attached. Intercompany mismatches, duplicate payments and unapproved items surface during the month, not after it. Controllers review and approve. The ledger stays the ledger.",
      image: planning,
      imageAlt: "A finance team planning together",
      caption: "Alfie for enterprise finance",
      trace: "CFO Office · Manufacturing · Mining · Construction",
      layout: "offset",
    },
    {
      heading: "Industry packs",
      lead: "The CFO office first. Focused industries on top.",
      body: "Four workspaces are built today. The CFO office is the primary one, the general dashboard every finance team starts from. Three focused industry packs sit on top of it, each bringing its own modules and language to the same core. Manufacturing adds costing and inventory, for standard cost variances and stock across plants. Mining adds capital projects and royalties, for joint ventures, operator statements and obligations. Construction adds the WIP schedule and contracts and change orders, for over and under billing, retainage and unapproved work. Further industries follow the same pattern, provisioned as packs rather than forked products.",
      image: construction,
      imageAlt: "A construction site from above",
      caption: "Packs for how each industry runs",
      layout: "pair",
      pairImage: blueprint,
    },
    {
      heading: "Prepared for sign-off",
      lead: "Judgment stays with people.",
      body: "Post-close adjustments, forecasts and board reporting arrive prepared, with sources attached and approvals routed by size and role. The CFO office gains speed without giving up control, and every number in the room can be traced to the record behind it.",
      image: gradHero,
      caption: "Prepared, approved, recorded",
      layout: "full",
    },
  ],
  related: [
    { label: "Insurance", to: "/insurance" },
    { label: "Government", to: "/government" },
    { label: "Financial Institutions", to: "/financial-institutions" },
  ],
};

const government: ProjectPageData = {
  status: "In development",
  disciplines: "Budget Execution, Procurement, Oversight",
  titleWhite: "Government",
  titleGrey: "public money, accounted for in the open.",
  heroImage: gradSunset,
  heroCaption: "Alfie for government",
  lead: "Budget execution and procurement oversight, starting with municipalities. Alfie surfaces exception patterns with the evidence side by side, so public finance teams can review, decide and show their work.",
  leadGrey: "Canadian data residency, in English and French.",
  metadata: [
    { label: "Built for", value: "Municipalities first" },
    { label: "Workspace", value: "Budget execution and procurement" },
    { label: "Residency", value: "Canadian data residency" },
    { label: "Status", value: "In development" },
  ],
  sections: [
    {
      heading: "Budget execution",
      lead: "The plan, watched as it is spent.",
      body: "Operating and capital budgets tracked against actuals through the year, with lines drifting off plan surfaced early: overtime running ahead of budget, winter materials consumed faster than the season allows. Forecasts update as spending lands, so council and the public see the same picture the finance team sees.",
      image: cityStreet,
      imageAlt: "A city street between towers",
      caption: "Spending against plan",
      layout: "full",
    },
    {
      heading: "Procurement oversight",
      lead: "Patterns worth a second look.",
      body: "Contracts awarded just under a tender threshold, duplicate payments across payment methods, vendors splitting work in ways policy did not intend. Alfie assembles the contracts, invoices and approvals side by side and prepares the briefing note. Reviewers decide what it means.",
      image: papers,
      imageAlt: "Financial papers reviewed by hand",
      caption: "Evidence side by side",
      layout: "offset",
    },
    {
      heading: "Evidence, not conclusions",
      lead: "Alfie never claims wrongdoing.",
      body: "An exception pattern is a question, not an accusation. Splitting can be legitimate, thresholds can be met honestly, and only people with the full context can judge. Alfie is built to strengthen that judgment with evidence and a clear record, which is what public accountability actually requires.",
      image: gradSoft,
      caption: "People review, people decide",
      layout: "pair",
      pairImage: cityAerial,
    },
  ],
  related: [
    { label: "Insurance", to: "/insurance" },
    { label: "Enterprise Finance", to: "/enterprise-finance" },
    { label: "Financial Institutions", to: "/financial-institutions" },
  ],
};

const financialInstitutions: ProjectPageData = {
  status: "In development",
  disciplines: "Banking, Payments, Wealth, Fintech",
  titleWhite: "Financial Institutions",
  titleGrey: "intelligence infrastructure for builders.",
  heroImage: gradSoft,
  heroCaption: "Alfie for financial institutions",
  lead: "Financial intelligence infrastructure for the institutions building and delivering financial services, from fintechs and payment providers to banks, investment firms and wealth managers.",
  leadGrey: "The layer Alfie was born in, at Renda.",
  metadata: [
    { label: "Built for", value: "Banks, fintechs, payment providers" },
    { label: "Interfaces", value: "APIs and SDKs" },
    { label: "Powers", value: "Categorization, reasoning, conversation" },
    { label: "Status", value: "In development" },
  ],
  sections: [
    {
      heading: "Build on the layer",
      lead: "Smarter products, sooner.",
      body: "Transaction categorization, financial reasoning, forecasting and conversational intelligence through APIs and SDKs. Product and technology teams get the intelligence layer to build banking, payments and wealth experiences that understand money, without assembling complex data and modelling infrastructure from scratch.",
      image: towers,
      imageAlt: "Financial towers from below",
      caption: "Infrastructure, not another app",
      layout: "full",
    },
    {
      heading: "Products it powers",
      lead: "From accounts to advice.",
      body: "An account that explains itself. A payment flow that warns before a mistake. A wealth experience that reasons across a client's whole picture. The same core that runs Alfie's own workspaces is available inside yours, with the Assistant and Actions patterns included.",
      image: gradAuroraMint,
      caption: "One core, many products",
      layout: "offset",
    },
    {
      heading: "Regulated by design",
      lead: "Controls your regulators expect.",
      body: "Permissions, audit trails, data residency options and human approval built into the layer itself. Intelligence that can act is only deployable when it can also account for itself, and that accounting is part of the platform, not a feature to add later.",
      image: skyline,
      imageAlt: "A financial district skyline at sunset",
      caption: "Accountable intelligence",
      layout: "pair",
      pairImage: gradHero,
    },
  ],
  related: [
    { label: "Insurance", to: "/insurance" },
    { label: "Enterprise Finance", to: "/enterprise-finance" },
    { label: "Government", to: "/government" },
  ],
};

export function InsurancePage() {
  return <ProjectPage data={insurance} />;
}
export function EnterpriseFinancePage() {
  return <LegacyProjectPage data={enterpriseFinance} />;
}
export function GovernmentPage() {
  return <LegacyProjectPage data={government} />;
}
export function FinancialInstitutionsPage() {
  return <LegacyProjectPage data={financialInstitutions} />;
}
