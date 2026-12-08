import InfoPage, { InfoSection } from "@/components/alfie-platform/InfoPage";

export default function About() {
  return (
    <InfoPage
      title="About Alfie"
      intro="Alfie is the intelligence layer for financial systems. It sits above the systems organizations already run, reads across them, and prepares the work for people to approve."
    >
      <InfoSection id="what" title="What Alfie is">
        <p>
          Alfie is one core with full product lines on top of it. It processes financial information, understands it
          in context, and makes that understanding available to products, teams and workflows. It does not replace
          the ledger, the policy administration system or the ERP. It works above them, and everything it produces
          is traceable to its evidence.
        </p>
      </InfoSection>
      <InfoSection id="layers" title="One layer, four ways to build with it">
        <p>
          <span>Intelligence</span>: financial context, analysis, reasoning, forecasting and
          insights. <span>Assistant</span>: conversational financial intelligence for customers
          and employees. <span>Actions</span>: intelligence connected to authorized workflows
          and systems. <span>Platform</span>: APIs, SDKs, integrations and infrastructure for
          building with Alfie. Every capability shares the same financial understanding underneath.
        </p>
      </InfoSection>
      <InfoSection id="lines" title="Product lines">
        <p>
          Insurance came first: a workspace for the whole insurer, across claims, underwriting, policy, pricing and
          actuarial, finance and reporting. Enterprise Finance followed: the CFO office above the ledger, with
          industry packs for manufacturing, mining, construction and more. Government is in development, starting
          with municipalities, where budget execution and procurement oversight need exactly the evidence-first
          approach Alfie is built on.
        </p>
      </InfoSection>
      <InfoSection id="renda" title="Built by Renda">
        <p>
          Alfie is built by Renda, the team behind Renda Banking, where the same financial intelligence works inside a
          modern banking experience. Alfie takes that intelligence layer and makes it available to the wider industry.
        </p>
      </InfoSection>
      <InfoSection id="status" title="Where we are">
        <p>
          Alfie is currently in development. The insurance and enterprise finance workspaces are built and being refined with a small group of organizations ahead of launch, and the government line is underway.
        </p>
      </InfoSection>
    </InfoPage>
  );
}
