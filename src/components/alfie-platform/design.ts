/* Design system, adapted from the Snøhetta project page philosophy:
   one neutral sans at regular weight, black and one grey on white,
   a strict 6-column grid with 40px margins and gutters, hierarchy by
   size and colour alone, whitespace instead of rules or boxes, and
   imagery carrying all colour. Nothing bold, nothing uppercase,
   no pills, cards, shadows or rounded corners. */

export const INK = "#111111";
export const GREY = "#8A8A8A";

/* Page margin and the 6-column grid everything aligns to. */
export const MARGIN = "px-5 md:px-10";
export const GRID = "lg:grid lg:grid-cols-6 lg:gap-x-10";

/* Type scale. Regular weight at every level. */
export const DISPLAY =
  "text-[clamp(44px,5.2vw,104px)] font-normal leading-[1.02] tracking-[-0.02em]";
export const LEAD = "text-[26px] font-normal leading-[1.28] md:text-[35px]";
export const BODY = "text-[20px] font-normal leading-[1.42] md:text-[24px]";
export const LABEL = "text-[19px] font-normal leading-[1.35] md:text-[21px]";
export const META = "text-[18px] font-normal leading-[1.35] md:text-[19px]";
export const CAPTION = "text-[16px] font-normal leading-[1.4] md:text-[17px]";

/* Section rhythm: whitespace separates, never rules. */
export const SECTION = "mt-28 md:mt-44";
