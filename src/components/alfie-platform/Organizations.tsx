import { Reveal } from "./Reveal";
import { Link } from "@/lib/router";
import orgFinancial from "@/assets/grad-soft.jpg";
import orgInsurance from "@/assets/grad-aurora-pink.jpg";
import orgEnterprise from "@/assets/grad-aurora-mint.jpg";
import orgGovernment from "@/assets/grad-sunset.jpg";
import pairNarrow from "@/assets/grad-hero.jpg";
import { BODY, CAPTION, GRID, GREY, GREY_SMALL, LABEL, LEAD, MARGIN, SECTION } from "./design";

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
  /* A quiet trace line under the image caption, never the main show. */
  trace?: string;
  to: string;
};

const organizations: Org[] = [
  {
    name: "Insurance",
    to: "/insurance",
    text: "A workspace for the whole insurer.",
    details:
      "Claims, underwriting, policy, pricing and actuarial, finance and reporting in one place, above the systems an insurer already runs. Alfie reads across them and flags what needs a person: a claim paid against a different approval, a reserve that no longer matches the evidence, a renewal priced on stale information. Every finding arrives with its supporting documents attached, so decisions stay traceable and auditable.",
    image: orgInsurance,
    layout: "full",
  },
  {
    name: "Enterprise Finance",
    to: "/enterprise-finance",
    text: "The CFO office, above the ledger.",
    details:
      "Close, reconciliations, payables, receivables, treasury, planning and reporting across entities, currencies and systems. One core, with industry packs for manufacturing, mining, construction and more, so the work fits how each business actually runs. Alfie prepares journal entries, reviews and reports for human sign-off. It does not replace the ERP or the ledger. It makes the team above them faster and more certain.",
    image: orgEnterprise,
    layout: "offset",
    trace: "Manufacturing \u00b7 Mining \u00b7 Construction \u00b7 Energy \u00b7 Logistics \u00b7 Healthcare",
  },
  {
    name: "Government",
    to: "/government",
    text: "Public money, accounted for in the open.",
    details:
      "Budget execution and procurement oversight, starting with municipalities. Alfie surfaces exception patterns with the evidence side by side: contracts awarded just under a tender threshold, duplicate payments, spending lines drifting off plan. It never draws conclusions about intent. People review, people decide, and the record shows why. Canadian data residency, in English and French.",
    image: orgGovernment,
    layout: "pair",
    pairImage: pairNarrow,
  },
  {
    name: "Financial Institutions",
    to: "/financial-institutions",
    text: "Financial intelligence infrastructure for the institutions building and delivering financial services.",
    details:
      "From fintechs and payment providers to banks, investment firms, and wealth managers, Alfie provides financial data processing, transaction categorization, reasoning, forecasting, and conversational intelligence through APIs and SDKs. It gives product and technology teams the intelligence layer to build smarter financial products without assembling complex data and modelling infrastructure from scratch.",
    image: orgFinancial,
    layout: "full",
  },
];

function OrgImage({ org }: { org: Org }) {
  if (org.layout === "offset") {
    return (
      <div className={`${GRID} mt-14 md:mt-20`}>
        <Reveal className="lg:col-span-4 lg:col-start-3">
          <img src={org.image} alt={org.name} loading="lazy" className="aspect-[3/2] w-full object-cover" />
          <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1">
            <p className={CAPTION} style={{ color: GREY_SMALL }}>
              Alfie for {org.name.toLowerCase()}
            </p>
            {org.trace && (
              <p className={CAPTION} style={{ color: GREY_SMALL }}>
                {org.trace}
              </p>
            )}
          </div>
        </Reveal>
      </div>
    );
  }
  if (org.layout === "pair") {
    return (
      <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-6">
        <Reveal className="lg:col-span-4">
          <img src={org.image} alt={org.name} loading="lazy" className="aspect-[3/2] w-full object-cover" />
          <p className={`${CAPTION} mt-4`} style={{ color: GREY_SMALL }}>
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
      <p className={`${CAPTION} mt-4`} style={{ color: GREY_SMALL }}>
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
          Three product lines on one core, for organizations that operate on financial complexity.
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
                <p className={`${BODY} mt-8`}>
                  <Link to={org.to} className="transition-colors hover:text-[#949494]">
                    Alfie for {org.name.toLowerCase()} →
                  </Link>
                </p>
              </Reveal>
            </div>
          </div>
          <OrgImage org={org} />
        </div>
      ))}
    </section>
  );
}
