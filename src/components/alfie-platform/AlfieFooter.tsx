import alfieLogo from "@/assets/alfie-logo.png";
import { Link } from "@/lib/router";
import { GREY, GREY_SMALL, MARGIN } from "./design";

/* Footer matched to the reference layout: glyph alone in the first
   column, second column empty, link columns from the third column
   across, and a bottom block far below aligned to the same grid.
   One text size throughout (16px on a 26px pitch); hierarchy is
   purely by grey value, headings #949494, links #757575. No rule,
   whitespace separates. */

const columns: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Intelligence", to: "/#capabilities" },
      { label: "Assistant", to: "/#capabilities" },
      { label: "Actions", to: "/#capabilities" },
      { label: "Platform", to: "/#capabilities" },
      { label: "Developers", to: "/developers" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Insurance", to: "/#organizations" },
      { label: "Enterprise Finance", to: "/#organizations" },
      { label: "Government", to: "/#organizations" },
      { label: "Financial Institutions", to: "/#organizations" },
    ],
  },
  {
    title: "Trust",
    links: [
      { label: "Trust overview", to: "/trust" },
      { label: "Security", to: "/trust#security" },
      { label: "Compliance", to: "/trust#compliance" },
      { label: "Responsible AI", to: "/trust#responsible-ai" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

const TEXT = "text-[16px] font-normal leading-[26px]";

export default function AlfieFooter() {
  return (
    <footer className={`${MARGIN} mt-40 pb-10 md:mt-[250px]`}>
      <div className="grid grid-cols-2 gap-x-10 gap-y-12 lg:grid-cols-6">
        <div className="col-span-2 lg:col-span-1">
          <img src={alfieLogo} alt="Alfie logo" className="h-8 w-auto" />
        </div>
        <div className="hidden lg:block" />
        {columns.map((col) => (
          <div key={col.title}>
            <p className={`${TEXT} mb-5`} style={{ color: GREY }}>
              {col.title}
            </p>
            <ul>
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className={`${TEXT} transition-colors hover:text-white`}
                    style={{ color: GREY_SMALL }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-36 grid grid-cols-2 items-end gap-x-10 gap-y-12 md:mt-[216px] lg:grid-cols-6">
        <div className="hidden lg:col-span-2 lg:block" />
        <p className={TEXT} style={{ color: GREY_SMALL }}>
          © 2026 Alfie
        </p>
        <p className={TEXT} style={{ color: GREY_SMALL }}>
          Currently in development
        </p>
        <ul>
          <li>
            <Link to="/privacy" className={`${TEXT} transition-colors hover:text-white`} style={{ color: GREY_SMALL }}>
              Privacy
            </Link>
          </li>
          <li>
            <Link to="/terms" className={`${TEXT} transition-colors hover:text-white`} style={{ color: GREY_SMALL }}>
              Terms
            </Link>
          </li>
        </ul>
        <ul>
          <li>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noreferrer"
              className={`${TEXT} transition-colors hover:text-white`}
              style={{ color: GREY_SMALL }}
            >
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
