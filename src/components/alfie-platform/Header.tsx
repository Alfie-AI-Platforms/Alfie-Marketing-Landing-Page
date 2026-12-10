import { useEffect, useState } from "react";
import alfieLogo from "@/assets/alfie-logo.png";
import { Link } from "@/lib/router";
import { GREY, LABEL, LEAD, MARGIN } from "./design";

/* Header: the full written-out navigation with dropdowns, as
   before. At the top of the page it floats bare on the dark
   ground; as the user scrolls it compacts into a liquid glass
   bar, translucent with backdrop blur, a hairline border and a
   soft shadow, so it stands out over content and imagery.
   Dropdown panels use the same glass. On small screens the
   navigation collapses behind Menu, opening a frosted overlay. */

interface NavItem {
  label: string;
  to: string;
}

const menus: { label: string; items: NavItem[] }[] = [
  {
    label: "Product",
    items: [
      { label: "Intelligence", to: "/intelligence" },
      { label: "Assistant", to: "/assistant" },
      { label: "Actions", to: "/actions" },
      { label: "Platform", to: "/platform" },
    ],
  },
  {
    label: "Solutions",
    items: [
      { label: "Insurance", to: "/insurance" },
      { label: "Enterprise Finance", to: "/enterprise-finance" },
      { label: "Government", to: "/government" },
      { label: "Financial Institutions", to: "/financial-institutions" },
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
      { label: "About", to: "/about" },
      { label: "Careers", to: "/careers" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

const GLASS =
  "border border-white/[0.14] bg-black/[0.38] shadow-[0_12px_44px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.16)] backdrop-blur-xl backdrop-saturate-150";
const GLASS_LIGHT =
  "border border-black/[0.08] bg-white/[0.66] shadow-[0_12px_44px_rgba(0,0,0,0.12),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl backdrop-saturate-150";

function Dropdown({ label, items, darkText }: { label: string; items: NavItem[]; darkText?: boolean }) {
  return (
    <div className="group relative flex items-center">
      <button
        type="button"
        className={`flex items-center gap-1.5 py-2 text-[16px] transition-colors ${
          darkText ? "text-black/80 hover:text-black" : "text-white/90 hover:text-white"
        }`}
        aria-haspopup="true"
      >
        {label}
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          aria-hidden="true"
          className="opacity-60 transition-transform duration-300 group-hover:rotate-180"
        >
          <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
        <div className={`min-w-60 rounded-2xl p-2 ${darkText ? GLASS_LIGHT : GLASS}`}>
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`block rounded-xl px-3 py-2 text-[15px] transition-colors ${darkText ? "text-black/80 hover:bg-black/[0.05] hover:text-black" : "text-white/85 hover:bg-white/[0.09] hover:text-white"}`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Header({ light }: { light?: boolean }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  const compact = scrolled || open;
  const darkText = Boolean(light);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 ${MARGIN}`}>
        <div
          className={`flex items-center justify-between rounded-full transition-all duration-500 ease-out ${
            compact ? `mt-3 px-5 py-2.5 md:mt-4 md:px-7 ${light ? GLASS_LIGHT : GLASS}` : "mt-5 border border-transparent px-0 py-2 md:mt-8"
          }`}
        >
          <Link to="/" onClick={() => setOpen(false)} className={`flex items-center gap-2.5 text-[19px] ${darkText ? "text-black" : "text-white"}`}>
            <img src={alfieLogo} alt="Alfie logo" className="h-6 w-auto" />
            Alfie
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {menus.slice(0, 2).map((menu) => (
              <Dropdown key={menu.label} label={menu.label} items={menu.items} darkText={darkText} />
            ))}
            <Link to="/developers" className={`py-2 text-[16px] transition-colors ${darkText ? "text-black/80 hover:text-black" : "text-white/90 hover:text-white"}`}>
              Developers
            </Link>
            {menus.slice(2).map((menu) => (
              <Dropdown key={menu.label} label={menu.label} items={menu.items} darkText={darkText} />
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              className={`py-2 text-[16px] lg:hidden ${darkText ? "text-black" : "text-white"}`}
            >
              {open ? "Close" : "Menu"}
            </button>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className={`hidden rounded-full px-4 py-1.5 text-[14px] transition-colors sm:block ${darkText ? "bg-black text-white hover:bg-black/85" : "bg-white text-black hover:bg-white/85"}`}
            >
              Talk to us
            </Link>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-black/[0.72] backdrop-blur-2xl backdrop-saturate-150">
          <div className={`${MARGIN} pb-16 pt-32 md:pt-40`}>
            <div className="grid gap-x-10 gap-y-14 sm:grid-cols-2">
              {menus.map((group) => (
                <div key={group.label}>
                  <p className={LABEL} style={{ color: GREY }}>
                    {group.label}
                  </p>
                  <ul className="mt-5 space-y-2">
                    {group.items.map((item) => (
                      <li key={item.label}>
                        <Link
                          to={item.to}
                          onClick={() => setOpen(false)}
                          className={`${LEAD} block text-white transition-colors hover:text-[#949494]`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div>
                <p className={LABEL} style={{ color: GREY }}>
                  Developers
                </p>
                <ul className="mt-5 space-y-2">
                  <li>
                    <Link
                      to="/developers"
                      onClick={() => setOpen(false)}
                      className={`${LEAD} block text-white transition-colors hover:text-[#949494]`}
                    >
                      Documentation
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <p className={`${LABEL} mt-20`} style={{ color: GREY }}>
              Currently in development. Coming soon.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
