import alfieLogo from "@/assets/alfie-logo.png";
import { Link } from "@/lib/router";
import { GREY, GREY_SMALL, MARGIN, META } from "./design";

/* Footer: always a black section on every page, whatever the
   page ground. No top rule, the mark large in the left column
   and link columns on the grid. Headings and links are grey at
   the same size; nothing is darker or bolder. */

const footerCols: { title: string; links: { label: string; to?: string; href?: string }[] }[] = [
  {
    title: "Product",
    links: [
      { label: "Intelligence", to: "/intelligence" },
      { label: "Assistant", to: "/assistant" },
      { label: "Actions", to: "/actions" },
      { label: "Platform", to: "/platform" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Insurance", to: "/insurance" },
      { label: "Enterprise Finance", to: "/enterprise-finance" },
      { label: "Government", to: "/government" },
      { label: "Financial Institutions", to: "/financial-institutions" },
    ],
  },
  {
    title: "Developers",
    links: [
      { label: "Documentation", to: "/developers#documentation" },
      { label: "API Reference", to: "/developers#api-reference" },
      { label: "Integrations", to: "/developers#integrations" },
      { label: "Changelog", to: "/developers#changelog" },
    ],
  },
  {
    title: "Trust and Legal",
    links: [
      { label: "Security", to: "/trust#security" },
      { label: "Compliance", to: "/trust#compliance" },
      { label: "Responsible AI", to: "/trust#responsible-ai" },
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Contact", to: "/contact" },
      { label: "LinkedIn", href: "https://www.linkedin.com" },
    ],
  },
];

export default function AlfieFooter() {
  return (
    <footer style={{ backgroundColor: "#000000", color: "#FFFFFF" }}>
      <div className={`${MARGIN} pb-10 pt-32 md:pt-44`}>
      <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-6">
        <div>
          <img src={alfieLogo} alt="Alfie logo" className="h-14 w-auto" />
          <p className={`${META} mt-6 max-w-[240px]`} style={{ color: GREY_SMALL }}>
            The intelligence layer for financial systems. Built by Renda.
          </p>
        </div>
        {footerCols.map((col) => (
          <div key={col.title}>
            <p className={META} style={{ color: GREY }}>
              {col.title}
            </p>
            <ul className="mt-2">
              {col.links.map((link) => (
                <li key={link.label} className="leading-[27px]">
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`${META} transition-colors hover:text-white`}
                      style={{ color: GREY_SMALL }}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      to={link.to ?? "/"}
                      className={`${META} transition-colors hover:text-white`}
                      style={{ color: GREY_SMALL }}
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-24 grid gap-x-10 gap-y-3 md:mt-32 lg:grid-cols-6">
        <p className={`${META} lg:col-start-2`} style={{ color: GREY_SMALL }}>
          © 2026 Alfie
        </p>
        <p className={`${META} lg:col-span-2 lg:col-start-4`} style={{ color: GREY_SMALL }}>
          Currently in development. Coming soon.
        </p>
        <p className={`${META} lg:col-start-6 lg:text-right`} style={{ color: GREY_SMALL }}>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-white"
          >
            LinkedIn
          </a>
        </p>
      </div>
      </div>
    </footer>
  );
}
