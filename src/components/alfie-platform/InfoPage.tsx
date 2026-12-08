import type { ReactNode } from "react";
import Header from "./Header";
import AlfieFooter from "./AlfieFooter";
import { BG, BODY, DISPLAY, GRID, GREY, INK, LABEL, LEAD, MARGIN } from "./design";

/* Shared layout for the information pages (Trust, Developers, About,
   Contact, Privacy, Terms) in the same system as the home page:
   long white opening, display title, lead introduction offset in
   the grid, then sections with a small grey heading in the left
   column and body text in the right half. */

export const FONT = 'Inter, "Helvetica Neue", Helvetica, Arial, sans-serif';

export default function InfoPage({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <main className="min-h-screen" style={{ fontFamily: FONT, color: INK, backgroundColor: BG }}>
      <Header />
      <section className={`${MARGIN} pt-44 md:pt-[250px]`}>
        <h1 className={DISPLAY}>{title}</h1>
        <div className={`${GRID} mt-16 md:mt-24`}>
          <p className={`${LEAD} lg:col-span-4 lg:col-start-3`}>{intro}</p>
        </div>
        <div>{children}</div>
      </section>
      <AlfieFooter />
    </main>
  );
}

export function InfoSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-24 scroll-mt-24 md:mt-36">
      <div className={GRID}>
        <h2 className={`${LABEL} lg:col-span-2`} style={{ color: GREY }}>
          {title}
        </h2>
        <div className={`${BODY} mt-6 space-y-8 lg:col-span-3 lg:col-start-4 lg:mt-0`}>{children}</div>
      </div>
    </section>
  );
}
