import { Reveal } from "./Reveal";
import { BODY, GRID, GREY, LABEL, LEAD, MARGIN, SECTION } from "./design";

/* A text section in the reference layout: small grey heading in the
   left column, body in the right half, the left side left empty.
   Steps are paragraphs, not cards. */

const dataSteps = [
  {
    num: "01",
    title: "Connect",
    text: "Accounts, ledgers, documents and systems of record come in through one interface.",
  },
  {
    num: "02",
    title: "Understand",
    text: "Alfie resolves, classifies and models financial activity into structured meaning.",
  },
  {
    num: "03",
    title: "Reason",
    text: "Context is combined into analysis, forecasting and explanations you can defend, with the evidence attached.",
  },
  {
    num: "04",
    title: "Act",
    text: "Prepared actions go to a person for approval, then execute in authorized workflows with a full audit trail.",
  },
];

export default function DataToDecisions() {
  return (
    <section className={`${MARGIN} ${SECTION}`}>
      <div className={GRID}>
        <h2 className={`${LABEL} lg:col-span-2`} style={{ color: GREY }}>
          From data to decisions
        </h2>
        <div className="mt-6 lg:col-span-3 lg:col-start-4 lg:mt-0">
          <Reveal>
            <p className={LEAD}>From raw financial data to defensible decisions.</p>
          </Reveal>
          <div className="mt-12 space-y-10 md:mt-16">
            {dataSteps.map((step) => (
              <Reveal key={step.title}>
                <p className={BODY}>
                  <span style={{ color: GREY }}>{step.num}</span> {step.title}
                </p>
                <p className={`${BODY} mt-2`}>{step.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
