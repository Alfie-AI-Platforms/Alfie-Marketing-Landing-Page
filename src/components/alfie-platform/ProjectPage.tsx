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

/* Product and solution pages in the same design thesis as the home
   page, following the reference project page: long white space,
   huge two-tone title, small metadata row, one full-bleed image
   with a quiet caption, lead text offset to the right half, a
   metadata block, then story sections with grey headings in the
   left column and imagery in grid patterns. Real photography and
   the Alfie gradients alternate so every page mixes both. */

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

export default function ProjectPage({ data, children }: { data: ProjectPageData; children?: ReactNode }) {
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
