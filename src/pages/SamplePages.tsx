import Header from "@/components/alfie-platform/Header";
import AlfieFooter from "@/components/alfie-platform/AlfieFooter";
import { Reveal } from "@/components/alfie-platform/Reveal";
import { Link } from "@/lib/router";
import type { ProjectPageData } from "@/components/alfie-platform/ProjectPage";
import { insurance } from "./SolutionPages";
import { intelligence } from "./ProductPages";

/* Sample pages for comparing the Harvey treatment on product and
   solution pages before rolling it out. Sample 1 is Insurance,
   Sample 2 is Intelligence. Same content, imagery and traces as
   the live pages; only the design language changes to match the
   new home page: asymmetric hero, white and grey text logic,
   hairlines, rounded inset imagery on desaturated grounds, wide
   gutters, Inter on black, identical glass header and footer. */

const INK = "#FAFAF8";
const GREY = "#949494";
const GREY_SMALL = "#757575";
const HAIRLINE = "#2E2E2C";
const GUTTER = "px-5 md:px-10 xl:px-32";
const SANS = "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif";

function HarveyProjectPage({ data }: { data: ProjectPageData }) {
  return (
    <main className="min-h-screen" style={{ fontFamily: SANS, backgroundColor: "#000000", color: INK }}>
      <Header />

      <section className={`${GUTTER} pt-36 md:pt-44`}>
        <div className="grid gap-12 lg:grid-cols-[55%_45%]">
          <Reveal>
            <h1 className="text-[clamp(48px,5vw,100px)] leading-[1.04] tracking-[-0.02em]">
              {data.titleWhite}
              <br />
              <span style={{ color: GREY }}>{data.titleGrey}</span>
            </h1>
            <p className="mt-10 text-[15px] font-medium" style={{ color: GREY_SMALL }}>
              {data.status} · {data.disciplines}
            </p>
          </Reveal>
          <Reveal className="lg:pt-36">
            <p className="max-w-[500px] text-[19px] leading-[1.4]">
              {data.lead} <span style={{ color: GREY }}>{data.leadGrey}</span>
            </p>
            <Link
              to="/contact"
              className="mt-9 inline-flex h-12 items-center rounded-md px-6 text-[16px] font-medium"
              style={{ backgroundColor: INK, color: "#000000" }}
            >
              Talk to us
            </Link>
          </Reveal>
        </div>
        <Reveal className="mt-24 md:mt-32">
          <img
            src={data.heroImage}
            alt=""
            className="aspect-[4/3] w-full rounded-xl object-cover saturate-[0.7] sm:aspect-[16/9] lg:aspect-[21/10]"
          />
          <p className="mt-4 text-[14px]" style={{ color: GREY_SMALL }}>
            {data.heroCaption}
          </p>
        </Reveal>
      </section>

      <section className={`${GUTTER} py-24 md:py-36`}>
        <div>
          {data.metadata.map((item) => (
            <div
              key={item.label}
              className="grid gap-2 py-7 md:grid-cols-[38%_62%]"
              style={{ borderTop: `1px solid ${HAIRLINE}` }}
            >
              <p className="text-[15px] font-medium" style={{ color: GREY_SMALL }}>
                {item.label}
              </p>
              <p className="text-[24px] leading-[1.3] md:text-[30px]">{item.value}</p>
            </div>
          ))}
        </div>
      </section>

      {data.sections.map((section) => (
        <section key={section.heading} className={`${GUTTER} py-20 md:py-32`}>
          <div className="grid gap-10 lg:grid-cols-[38%_50%] lg:gap-[12%]">
            <h2 className="text-[34px] font-medium leading-[1.12] md:text-[44px]">
              {section.heading}
            </h2>
            <div>
              {section.lead && <p className="text-[26px] leading-[1.3] md:text-[30px]">{section.lead}</p>}
              <p className={`text-[18px] leading-[1.55] ${section.lead ? "mt-6" : ""}`} style={{ color: GREY }}>
                {section.body}
              </p>
            </div>
          </div>
          {section.image && (
            <Reveal className="mt-16 md:mt-20">
              {section.layout === "pair" && section.pairImage ? (
                <div className="grid gap-5 lg:grid-cols-[66%_34%]">
                  <img
                    src={section.image}
                    alt={section.imageAlt ?? ""}
                    loading="lazy"
                    className="aspect-[3/2] w-full rounded-[10px] object-cover saturate-[0.75]"
                  />
                  <img
                    src={section.pairImage}
                    alt=""
                    loading="lazy"
                    className="aspect-[3/2] w-full rounded-[10px] object-cover saturate-[0.75] lg:aspect-auto lg:h-full"
                  />
                </div>
              ) : (
                <img
                  src={section.image}
                  alt={section.imageAlt ?? ""}
                  loading="lazy"
                  className={`w-full rounded-[10px] object-cover saturate-[0.75] ${
                    section.layout === "offset" ? "aspect-[3/2] lg:ml-auto lg:w-[66%]" : "aspect-[16/9]"
                  }`}
                />
              )}
              {(section.caption || section.trace) && (
                <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1">
                  <p className="text-[14px]" style={{ color: GREY_SMALL }}>
                    {section.caption}
                  </p>
                  {section.trace && (
                    <p className="text-[14px]" style={{ color: GREY_SMALL }}>
                      {section.trace}
                    </p>
                  )}
                </div>
              )}
            </Reveal>
          )}
        </section>
      ))}

      <section className={`${GUTTER} py-24 md:py-36`}>
        <div className="grid gap-10 lg:grid-cols-[38%_50%] lg:gap-[12%]">
          <h2 className="text-[34px] font-medium leading-[1.12] md:text-[44px]">
            Continue <span style={{ color: GREY }}>Exploring</span>
          </h2>
          <ul className="space-y-3">
            {data.related.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="group text-[30px] leading-[1.25] transition-colors hover:text-[#949494] md:text-[36px]">
                  {item.label}
                  <span className="opacity-0 transition-opacity group-hover:opacity-100"> →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <AlfieFooter />
    </main>
  );
}

export function Sample1Page() {
  return <HarveyProjectPage data={insurance} />;
}

export function Sample2Page() {
  return <HarveyProjectPage data={intelligence} />;
}
