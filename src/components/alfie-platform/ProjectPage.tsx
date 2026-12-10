import type { ReactNode } from "react";
import Header from "./Header";
import AlfieFooter from "./AlfieFooter";
import BuildWithAlfieCTA from "./BuildWithAlfieCTA";
import { Reveal } from "./Reveal";
import { Link } from "@/lib/router";
import {
  BG,
  BODY,
  CAPTION,
  DISPLAY,
  GRID,
  GREY,
  GREY_SMALL,
  INK,
  LABEL,
  LEAD,
  MARGIN,
  META,
  SECTION,
} from "./design";

/* Product and solution page templates. The standard template
   follows the Harvey design philosophy of the home page:
   asymmetric hero, white and grey text logic, hairlines, rounded
   inset imagery on desaturated grounds, wide gutters, Inter on
   black. LegacyProjectPage is the previous project-page layout,
   kept only for pages not yet switched and deleted once the
   rollout completes. */

export interface PageSection {
  heading: string;
  lead?: string;
  body: string;
  image?: string;
  imageAlt?: string;
  caption?: string;
  layout?: "full" | "offset" | "pair";
  pairImage?: string;
  trace?: string;
}

export interface ProjectPageData {
  status: string;
  disciplines: string;
  titleWhite: string;
  titleGrey: string;
  heroImage: string;
  heroCaption: string;
  lead: string;
  leadGrey: string;
  metadata: { label: string; value: string }[];
  sections: PageSection[];
  related: { label: string; to: string }[];
}

const FONT = "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif";

function SectionImage({ section }: { section: PageSection }) {
  if (!section.image) return null;
  const captionRow = (section.caption || section.trace) && (
    <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1">
      <p className={CAPTION} style={{ color: GREY_SMALL }}>
        {section.caption}
      </p>
      {section.trace && (
        <p className={CAPTION} style={{ color: GREY_SMALL }}>
          {section.trace}
        </p>
      )}
    </div>
  );
  if (section.layout === "offset") {
    return (
      <div className={`${GRID} mt-14 md:mt-20`}>
        <Reveal className="lg:col-span-4 lg:col-start-3">
          <img src={section.image} alt={section.imageAlt ?? ""} loading="lazy" className="aspect-[3/2] w-full object-cover" />
          {captionRow}
        </Reveal>
      </div>
    );
  }
  if (section.layout === "pair") {
    return (
      <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-6">
        <Reveal className="lg:col-span-4">
          <img src={section.image} alt={section.imageAlt ?? ""} loading="lazy" className="aspect-[3/2] w-full object-cover" />
          {captionRow}
        </Reveal>
        {section.pairImage && (
          <Reveal className="lg:col-span-2">
            <img src={section.pairImage} alt="" loading="lazy" className="aspect-[4/5] w-full object-cover lg:aspect-auto lg:h-full" />
          </Reveal>
        )}
      </div>
    );
  }
  return (
    <Reveal className="mt-14 md:mt-20">
      <img
        src={section.image}
        alt={section.imageAlt ?? ""}
        loading="lazy"
        className="aspect-[4/3] w-full object-cover sm:aspect-[16/10] lg:aspect-[16/9]"
      />
      {captionRow}
    </Reveal>
  );
}

export function LegacyProjectPage({ data, children }: { data: ProjectPageData; children?: ReactNode }) {
  return (
    <main className="min-h-screen" style={{ fontFamily: FONT, color: INK, backgroundColor: BG }}>
      <Header />

      <section className="pt-44 md:pt-[250px]">
        <div className={MARGIN}>
          <h1 className={DISPLAY}>
            <span className="block">{data.titleWhite}</span>
            <span className="block" style={{ color: GREY }}>
              {data.titleGrey}
            </span>
          </h1>
          <div className={`${GRID} mt-10 md:mt-14`}>
            <p className={`${LABEL} lg:col-span-2`}>{data.status}</p>
            <p className={`${LABEL} mt-2 lg:col-span-3 lg:col-start-3 lg:mt-0`}>{data.disciplines}</p>
          </div>
        </div>
        <Reveal className="mt-12 md:mt-16">
          <img src={data.heroImage} alt="" className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/10]" />
        </Reveal>
        <p className={`${MARGIN} ${CAPTION} mt-4`} style={{ color: GREY_SMALL }}>
          {data.heroCaption}
        </p>

        <div className={`${MARGIN} mt-20 md:mt-28`}>
          <div className={GRID}>
            <div className="lg:col-span-4 lg:col-start-3">
              <p className={LEAD}>{data.lead}</p>
              <p className={`${LEAD} mt-8`} style={{ color: GREY }}>
                {data.leadGrey}
              </p>
            </div>
          </div>

          <div className={`${GRID} mt-24 gap-y-10 md:mt-36`}>
            <div className="hidden lg:block lg:col-span-2" />
            {data.metadata.map((item) => (
              <div key={item.label}>
                <p className={META} style={{ color: GREY_SMALL }}>
                  {item.label}
                </p>
                <p className={`${META} mt-1`}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {data.sections.map((section) => (
        <section key={section.heading} className={`${MARGIN} ${SECTION}`}>
          <div className={GRID}>
            <h2 className={`${LABEL} lg:col-span-2`} style={{ color: GREY }}>
              {section.heading}
            </h2>
            <div className="mt-6 lg:col-span-3 lg:col-start-4 lg:mt-0">
              {section.lead && <p className={LEAD}>{section.lead}</p>}
              <p className={`${BODY} ${section.lead ? "mt-8" : ""}`}>{section.body}</p>
            </div>
          </div>
          <SectionImage section={section} />
        </section>
      ))}

      {children}

      <section className={`${MARGIN} ${SECTION}`}>
        <div className={GRID}>
          <h2 className={`${LABEL} lg:col-span-2`} style={{ color: GREY }}>
            Continue
          </h2>
          <ul className="mt-6 space-y-2 lg:col-span-3 lg:col-start-4 lg:mt-0">
            {data.related.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={`${LEAD} block transition-colors hover:text-[#949494]`}>
                  {item.label} →
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BuildWithAlfieCTA />
      <AlfieFooter />
    </main>
  );
}

const HAIRLINE = "#2E2E2C";
const GUTTER = "px-5 md:px-10 xl:px-32";
const SANS = "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif";

export default function ProjectPage({ data }: { data: ProjectPageData }) {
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

