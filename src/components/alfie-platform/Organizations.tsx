import { Reveal } from "./Reveal";
import orgFinancial from "@/assets/grad-soft.jpg";
import orgInsurance from "@/assets/grad-aurora-pink.jpg";
import orgEnterprise from "@/assets/grad-aurora-mint.jpg";
import orgGovernment from "@/assets/grad-sunset.jpg";
import pairNarrow from "@/assets/grad-hero.jpg";
import { BODY, CAPTION, GRID, GREY, LABEL, LEAD, MARGIN, SECTION } from "./design";

/* Organizations as project story sections: small grey heading in
   the left column, lead line and body in the right half, then an
   image in one of the grid patterns (full inset width, right-offset,
   asymmetric pair), caption quiet beneath. Everything visible,
   nothing hidden behind hover or expansion. */

type Org = {
  name: string;
  text: string;
  details: string;
  image: string;
  layout: "full" | "offset" | "pair";
  pairImage?: string;
};

const organizations: Org[] = [
  {
    name: "Financial Institutions",
    text: "Financial intelligence infrastructure for the institutions building and delivering financial services.",
    details:
      "From fintechs and payment providers to banks, investment firms, and wealth managers, Alfie provides financial data processing, transaction categorization, reasoning, forecasting, and conversational intelligence through APIs and SDKs. It gives product and technology teams the intelligence layer to build smarter financial products without assembling complex data and modelling infrastructure from scratch.",
    image: orgFinancial,
    layout: "full",
  },
  {
    name: "Insurance",
    text: "Better financial evidence. More informed decisions.",
    details:
      "Underwriting and claims processes depend on understanding complex financial information. Alfie analyzes statements, documents, and transaction histories, extracts relevant information, identifies patterns, and produces traceable findings with supporting evidence. This helps reduce manual review, improve consistency, and support more informed decisions while maintaining an auditable record.",
    image: orgInsurance,
    layout: "offset",
  },
  {
    name: "Enterprise",
    text: "Complex financial operations, easier to understand and act on.",
    details:
      "Finance teams operate across ledgers, banks, entities, and spreadsheets. Alfie connects financial information across these environments to support reconciliation, identify anomalies, answer questions in natural language, and prepare or initiate authorized workflows. It gives organizations a more connected view of their financial operations and helps teams move from analysis to action.",
    image: orgEnterprise,
    layout: "pair",
    pairImage: pairNarrow,
  },
  {
    name: "Government",
    text: "Financial analysis at scale, with intelligent workflows.",
    details:
      "Government organizations manage complex financial information across departments, programs, and public services. Alfie helps review, classify, reconcile, and explain financial activity at scale, supporting analysis, reporting, and operational workflows. Its architecture can support deployment, data residency, access controls, and audit requirements appropriate to regulated public-sector environments.",
    image: orgGovernment,
    layout: "full",
  },
];

function OrgImage({ org }: { org: Org }) {
  if (org.layout === "offset") {
    return (
      <div className={`${GRID} mt-14 md:mt-20`}>
        <Reveal className="lg:col-span-4 lg:col-start-3">
          <img src={org.image} alt={org.name} loading="lazy" className="aspect-[3/2] w-full object-cover" />
          <p className={`${CAPTION} mt-4`} style={{ color: GREY }}>
            Alfie for {org.name.toLowerCase()}
          </p>
        </Reveal>
      </div>
    );
  }
  if (org.layout === "pair") {
    return (
      <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-6">
        <Reveal className="lg:col-span-4">
          <img src={org.image} alt={org.name} loading="lazy" className="aspect-[3/2] w-full object-cover" />
          <p className={`${CAPTION} mt-4`} style={{ color: GREY }}>
            Alfie for {org.name.toLowerCase()}
          </p>
        </Reveal>
        <Reveal className="lg:col-span-2">
          <img
            src={org.pairImage}
            alt=""
            loading="lazy"
            className="aspect-[4/5] w-full object-cover lg:aspect-auto lg:h-full"
          />
        </Reveal>
      </div>
    );
  }
  return (
    <Reveal className="mt-14 md:mt-20">
      <img src={org.image} alt={org.name} loading="lazy" className="aspect-[4/3] w-full object-cover sm:aspect-[16/10] lg:aspect-[16/9]" />
      <p className={`${CAPTION} mt-4`} style={{ color: GREY }}>
        Alfie for {org.name.toLowerCase()}
      </p>
    </Reveal>
  );
}

export default function Organizations() {
  return (
    <section id="organizations" className={`${MARGIN} ${SECTION} scroll-mt-24`}>
      <div className={GRID}>
        <h2 className={`${LABEL} lg:col-span-2`} style={{ color: GREY }}>
          Organizations
        </h2>
        <p className={`${LEAD} mt-6 lg:col-span-3 lg:col-start-4 lg:mt-0`}>
          Built for organizations that operate on financial complexity.
        </p>
      </div>

      {organizations.map((org) => (
        <div key={org.name} className="mt-24 md:mt-36">
          <div className={GRID}>
            <h3 className={`${LABEL} lg:col-span-2`} style={{ color: GREY }}>
              {org.name}
            </h3>
            <div className="mt-6 lg:col-span-3 lg:col-start-4 lg:mt-0">
              <Reveal>
                <p className={LEAD}>{org.text}</p>
                <p className={`${BODY} mt-8`}>{org.details}</p>
              </Reveal>
            </div>
          </div>
          <OrgImage org={org} />
        </div>
      ))}
    </section>
  );
}
