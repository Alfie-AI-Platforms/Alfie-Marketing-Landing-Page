import { useEffect, useState } from "react";
import { Link } from "@/lib/router";
import { GREY, LABEL, LEAD, MARGIN } from "./design";

/* Header in the reference philosophy: no bar, no border, no shadow.
   Three bare text items float on the page, aligned to the grid:
   wordmark at the left margin, Menu at the third column, Talk to us
   at the right margin. Black text stays legible over the light
   gradient imagery, so no inversion is needed. All navigation
   lives behind Menu, which opens a full-screen white overlay. */

const menuGroups: { label: string; items: { label: string; to: string }[] }[] = [
  {
    label: "Product",
    items: [
      { label: "Intelligence", to: "/#capabilities" },
      { label: "Assistant", to: "/#capabilities" },
      { label: "Actions", to: "/#capabilities" },
      { label: "Platform", to: "/#capabilities" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { label: "Insurance", to: "/#organizations" },
      { label: "Enterprise Finance", to: "/#organizations" },
      { label: "Government", to: "/#organizations" },
      { label: "Financial Institutions", to: "/#organizations" },
    ],
  },
  {
    label: "Trust",
    items: [
      { label: "Trust overview", to: "/trust" },
      { label: "Security", to: "/trust#security" },
      { label: "Compliance", to: "/trust#compliance" },
      { label: "Responsible AI", to: "/trust#responsible-ai" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "Developers", to: "/developers" },
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 ${MARGIN}`}>
        <div className="grid grid-cols-2 items-baseline pt-6 md:pt-10 lg:grid-cols-6 lg:gap-x-10">
          <Link to="/" onClick={() => setOpen(false)} className={`${LABEL} justify-self-start`}>
            Alfie
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className={`${LABEL} hidden justify-self-start lg:col-start-3 lg:block`}
          >
            {open ? "Close" : "Menu"}
          </button>
          <div className="flex items-baseline justify-end gap-8 lg:col-start-6">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className={`${LABEL} lg:hidden`}
            >
              {open ? "Close" : "Menu"}
            </button>
            <Link to="/contact" onClick={() => setOpen(false)} className={`${LABEL} hidden sm:block`}>
              Talk to us
            </Link>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-white">
          <div className={`${MARGIN} pb-16 pt-32 md:pt-44`}>
            <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-6">
              {menuGroups.map((group, i) => (
                <div key={group.label} className={i === 0 ? "lg:col-start-3" : ""}>
                  <p className={LABEL} style={{ color: GREY }}>
                    {group.label}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.to}
                          onClick={() => setOpen(false)}
                          className={`${LEAD} block transition-colors hover:text-[#8A8A8A]`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-20 lg:grid lg:grid-cols-6 lg:gap-x-10">
              <p className={`${LABEL} lg:col-start-3`} style={{ color: GREY }}>
                Currently in development. Coming soon.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
