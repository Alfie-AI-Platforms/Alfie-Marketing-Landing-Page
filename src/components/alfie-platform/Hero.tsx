import heroImage from "@/assets/grad-hero.jpg";
import ChatDemo from "./ChatDemo";
import { Reveal } from "./Reveal";
import { CAPTION, DISPLAY, GRID, GREY, GREY_SMALL, LABEL, LEAD, MARGIN, META } from "./design";

/* Hero in the reference philosophy: a long stretch of empty white,
   then the title in black with its second line in grey at the same
   size, a small metadata row on the grid, and one full-bleed image
   with a quiet caption beneath. The lead introduction and the Ask
   Alfie demo sit offset in the right portion of the grid, followed
   by the four-column metadata block. */

const metadata: { label: string; value: string }[] = [
  { label: "Built for", value: "Insurers, enterprise finance teams, governments" },
  { label: "Product lines", value: "Insurance, Enterprise Finance, Government" },
  { label: "Works with", value: "The systems you already run" },
  { label: "By", value: "Renda" },
];

export default function Hero() {
  return (
    <section>
      <div className={`${MARGIN} pt-44 md:pt-[250px]`}>
        <h1 className={DISPLAY}>
          <span className="block">The intelligence layer</span>
          <span className="block" style={{ color: GREY }}>
            for financial systems.
          </span>
        </h1>

        <div className={`${GRID} mt-10 md:mt-12`}>
          <p className={`${LABEL} lg:col-span-2`}>In development</p>
          <p className={`${LABEL} mt-2 lg:col-span-3 lg:col-start-3 lg:mt-0`}>
            Insurance, Enterprise Finance, Government
          </p>
        </div>
      </div>

      <Reveal className="mt-12 md:mt-16">
        <img
          src={heroImage}
          alt="The Alfie gradient"
          className="aspect-[4/3] w-full object-cover sm:aspect-[16/10] lg:aspect-[16/9]"
        />
        <p className={`${MARGIN} ${CAPTION} mt-4`} style={{ color: GREY }}>
          Insurance, enterprise finance, government
        </p>
      </Reveal>

      <div className={`${MARGIN} ${GRID} mt-24 md:mt-36`}>
        <p className={`${LABEL} lg:col-span-2`} style={{ color: GREY }}>
          Overview
        </p>
        <div className="mt-6 lg:col-span-4 lg:col-start-3 lg:mt-0">
          <p className={LEAD}>
            Alfie sits above the systems you already run, reads across them, and prepares the work: reconciliations,
            reviews, reports and actions, each traceable to its evidence and approved by a person.
          </p>
          <p className={`${LEAD} mt-8`} style={{ color: GREY }}>
            Insurance and enterprise finance today. Government next.
          </p>
        </div>
      </div>

      <div className={`${MARGIN} ${GRID} mt-24 md:mt-32`}>
        <div className="lg:col-span-4 lg:col-start-3">
          <ChatDemo />
        </div>
      </div>

      <div className={`${MARGIN} mt-24 md:mt-32`}>
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-6">
          {metadata.map((item, i) => (
            <div key={item.label} className={i === 0 ? "lg:col-start-3" : ""}>
              <p className={META} style={{ color: GREY_SMALL }}>
                {item.label}
              </p>
              <p className={`${META} mt-1`}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
