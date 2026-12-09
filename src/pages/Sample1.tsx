import { useEffect, useState } from "react";
import { Link } from "@/lib/router";
import { Reveal } from "@/components/alfie-platform/Reveal";
import gradHero from "@/assets/grad-hero.jpg";
import gradAuroraPink from "@/assets/grad-aurora-pink.jpg";
import gradAuroraMint from "@/assets/grad-aurora-mint.jpg";
import gradSunset from "@/assets/grad-sunset.jpg";
import gradSoft from "@/assets/grad-soft.jpg";
import gradWavePink from "@/assets/grad-wave-pink.jpg";
import houseKeys from "@/assets/photos/house-keys.jpg";
import construction from "@/assets/photos/construction.jpg";
import cityStreet from "@/assets/photos/city-street.jpg";
import towers from "@/assets/photos/towers.jpg";
import dashboard from "@/assets/photos/dashboard.jpg";
import teamTable from "@/assets/photos/team-table.jpg";
import checklist from "@/assets/photos/checklist.jpg";
import codeDark from "@/assets/photos/code-dark.jpg";

/* Sample 1: the home page replicated in the Harvey design
   philosophy, adapted to our dark ground. Editorial and almost
   monochrome: a high-contrast serif at regular weight for display,
   a plain grotesque for everything else, hairlines instead of
   borders or shadows, small radii, wide gutters, generous section
   padding, product visuals inset and cropped on desaturated
   textured grounds, a hairline accordion, an editorial steps
   table, and a long quiet footer with the CTA as its top row.
   Background stays our black. */

/* Display type uses the main home page font, Inter at regular
   weight, hierarchy by size and colour alone. */
const SERIF = "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif";
const SANS = "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif";
const INK = "#FAFAF8";
const GREY = "#9A9A94";
const HAIRLINE = "#2E2E2C";
const GUTTER = "px-5 md:px-10 xl:px-32";

const nav: { label: string; items: { label: string; to: string }[] }[] = [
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
  { label: "Developers", items: [{ label: "Documentation", to: "/developers" }] },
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
      { label: "Contact", to: "/contact" },
      { label: "Sample 1", to: "/sample-1" },
    ],
  },
];

function SampleHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 transition-all duration-500"
        style={{
          backgroundColor: scrolled || open ? "rgba(0,0,0,0.72)" : "transparent",
          backdropFilter: scrolled || open ? "blur(16px) saturate(150%)" : "none",
          WebkitBackdropFilter: scrolled || open ? "blur(16px) saturate(150%)" : "none",
        }}
      >
        <div className="flex h-[68px] items-center justify-between px-5 md:px-10">
          <Link to="/" className="text-[29px] leading-none" style={{ fontFamily: SERIF, color: INK }}>
            Alfie
          </Link>
          <nav className="hidden items-center gap-10 lg:flex">
            {nav.map((menu) => (
              <div key={menu.label} className="group relative flex items-center">
                <button
                  type="button"
                  className="flex items-center gap-1.5 py-2 text-[15px] font-medium"
                  style={{ color: INK }}
                  aria-haspopup="true"
                >
                  {menu.label}
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true" className="opacity-60">
                    <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
                <div className="invisible absolute left-1/2 top-full z-50 -translate-x-1/2 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                  <div
                    className="min-w-56 rounded-lg p-2"
                    style={{ backgroundColor: "#111110", border: `1px solid ${HAIRLINE}` }}
                  >
                    {menu.items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        className="block rounded-md px-3 py-2 text-[15px] transition-colors hover:bg-white/[0.06]"
                        style={{ color: INK }}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="py-2 text-[15px] font-medium lg:hidden"
              style={{ color: INK }}
              aria-expanded={open}
            >
              {open ? "Close" : "Menu"}
            </button>
            <Link
              to="/contact"
              className="hidden h-9 items-center rounded-md px-4 text-[14px] font-medium sm:flex"
              style={{ border: `1px solid ${HAIRLINE}`, color: INK }}
            >
              Contact
            </Link>
            <Link
              to="/contact"
              className="flex h-9 items-center rounded-md px-4 text-[14px] font-medium"
              style={{ backgroundColor: INK, color: "#000000" }}
            >
              Talk to us
            </Link>
          </div>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-40 overflow-y-auto pt-24" style={{ backgroundColor: "rgba(0,0,0,0.92)", backdropFilter: "blur(20px)" }}>
          <div className="px-5 pb-16 md:px-10">
            {nav.map((group) => (
              <div key={group.label} className="py-6" style={{ borderTop: `1px solid ${HAIRLINE}` }}>
                <p className="text-[13px] font-medium" style={{ color: GREY }}>
                  {group.label}
                </p>
                <ul className="mt-4 space-y-2">
                  {group.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.to}
                        onClick={() => setOpen(false)}
                        className="block text-[34px] leading-tight"
                        style={{ fontFamily: SERIF, color: INK }}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/* The product visual as artifact: a workspace mock inset on a
   desaturated textured ground, cropped by the panel. */
function WorkspaceMock() {
  const rows = [
    { label: "Intercompany mismatch, prepared for review", value: "$18,400" },
    { label: "Duplicate payment recovered", value: "$41,250" },
    { label: "Close tasks complete", value: "36 of 47" },
    { label: "Auto-matched reconciliations", value: "96.1%" },
  ];
  return (
    <div className="relative overflow-hidden rounded-t-xl">
      <img src={gradHero} alt="" className="absolute inset-0 h-full w-full object-cover saturate-[0.45] brightness-[0.75]" />
      <div className="relative px-5 pt-10 sm:px-14 sm:pt-16 lg:px-36 lg:pt-20">
        <div className="overflow-hidden rounded-t-lg" style={{ backgroundColor: "#FAFAF8", color: "#121211" }}>
          <div className="flex">
            <div className="hidden w-44 shrink-0 flex-col gap-1 p-5 sm:flex" style={{ backgroundColor: "#111110", color: "#FAFAF8" }}>
              <p className="text-[20px]" style={{ fontFamily: SERIF }}>
                Alfie
              </p>
              {["Home", "Close", "Reconciliations", "Payables", "Treasury", "Reports"].map((item, i) => (
                <p key={item} className="py-1 text-[13px]" style={{ color: i === 0 ? "#FAFAF8" : "#9A9A94" }}>
                  {item}
                </p>
              ))}
            </div>
            <div className="min-w-0 flex-1 p-6 sm:p-10">
              <p className="text-[13px] font-medium" style={{ color: "#6B6B66" }}>
                Enterprise Finance
              </p>
              <p className="mt-2 text-[34px] leading-tight sm:text-[42px]" style={{ fontFamily: SERIF }}>
                October, closed with evidence.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-6">
                {[
                  { label: "Cash", value: "$18.4M" },
                  { label: "Revenue, October", value: "$9.8M" },
                  { label: "Revenue, year to date", value: "$102.6M" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-[12px]" style={{ color: "#6B6B66" }}>
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[26px] leading-none sm:text-[34px]" style={{ fontFamily: SERIF }}>
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-6 py-3"
                    style={{ borderTop: "1px solid #E2E2DD" }}
                  >
                    <p className="text-[14px]">{row.label}</p>
                    <p className="text-[18px]" style={{ fontFamily: SERIF }}>
                      {row.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const industries = ["Manufacturing", "Mining", "Construction", "Energy", "Logistics", "Healthcare"];

const audienceCards = [
  {
    title: "Alfie for Insurance",
    text: "Claims, underwriting, policy, pricing and actuarial, finance and reporting in one workspace, above the systems an insurer already runs.",
    to: "/insurance",
    ground: gradAuroraPink,
    image: houseKeys,
  },
  {
    title: "Alfie for Enterprise Finance",
    text: "The CFO office above the ledger, with focused packs for manufacturing, mining and construction on the same core.",
    to: "/enterprise-finance",
    ground: gradAuroraMint,
    image: construction,
  },
  {
    title: "Alfie for Government",
    text: "Budget execution and procurement oversight, starting with municipalities. Exception patterns with evidence, never conclusions.",
    to: "/government",
    ground: gradSunset,
    image: cityStreet,
  },
  {
    title: "Alfie for Financial Institutions",
    text: "Intelligence infrastructure for the institutions building and delivering financial services, through APIs and SDKs.",
    to: "/financial-institutions",
    ground: gradSoft,
    image: towers,
  },
];

const capabilities = [
  {
    title: "Intelligence",
    text: "Reads across ledgers, claims, policies and documents, and reasons over the whole picture. Findings arrive with their evidence attached.",
    to: "/intelligence",
    image: dashboard,
  },
  {
    title: "Assistant",
    text: "Conversational financial intelligence for customers, employees and finance teams. Ask in plain language, answered from the records.",
    to: "/assistant",
    image: teamTable,
  },
  {
    title: "Actions",
    text: "Prepared work, routed for human approval, executed in authorized workflows. Nothing moves money without a person.",
    to: "/actions",
    image: checklist,
  },
  {
    title: "Platform",
    text: "APIs, SDKs and integrations for building on the same understanding, in regulated environments.",
    to: "/platform",
    image: codeDark,
  },
];

function CapabilityAccordion() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setActive((a) => (a + 1) % capabilities.length), 5000);
    return () => clearInterval(t);
  }, [paused]);
  return (
    <section className={`${GUTTER} py-28 md:py-44`}>
      <div className="grid gap-14 lg:grid-cols-[38%_58%] lg:gap-[4%]">
        <div>
          <h2 className="text-[38px] font-medium leading-[1.12] md:text-[44px]" style={{ color: INK }}>
            One Platform for
            <br />
            Financial Work
          </h2>
          <div className="mt-12" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {capabilities.map((cap, i) => (
              <div key={cap.title} style={{ borderTop: `1px solid ${HAIRLINE}` }}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="w-full py-7 text-left text-[23px] font-medium transition-colors"
                  style={{ color: i === active ? INK : GREY }}
                >
                  {cap.title}
                </button>
                {i === active && (
                  <div className="pb-8">
                    <p className="max-w-[560px] text-[17px] leading-[1.5]" style={{ color: GREY }}>
                      {cap.text}
                    </p>
                    <Link
                      to={cap.to}
                      className="mt-4 inline-block text-[15px] font-medium underline underline-offset-4"
                      style={{ color: INK }}
                    >
                      Learn More →
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-[10px] lg:min-h-[640px]">
          {capabilities.map((cap, i) => (
            <img
              key={cap.title}
              src={cap.image}
              alt={cap.title}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover saturate-[0.7] transition-opacity duration-700"
              style={{ opacity: i === active ? 1 : 0 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const steps = [
  { num: "01", title: "Connect", text: "Ledgers, banks, claims, policies and documents, read where they already live." },
  { num: "02", title: "Understand", text: "Transactions and documents understood in context, across entities and periods." },
  { num: "03", title: "Reason", text: "Analysis, forecasting and explanations you can defend, with the evidence attached." },
  { num: "04", title: "Act", text: "Prepared actions approved by a person, executed in authorized workflows, fully recorded." },
];

const trustItems = [
  "Evidence attached to every finding",
  "Human approval before anything executes",
  "A full audit trail, by default",
  "Canadian data residency",
  "English and French operation",
  "Access controls by role and threshold",
];

const footerCols: { title: string; links: { label: string; to: string }[] }[] = [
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
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
      { label: "Sample 1", to: "/sample-1" },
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
];

export default function Sample1() {
  return (
    <main className="min-h-screen" style={{ fontFamily: SANS, backgroundColor: "#000000", color: INK }}>
      <SampleHeader />

      {/* Hero: asymmetric, serif headline left, subcopy right */}
      <section className={`${GUTTER} pt-36 md:pt-44`}>
        <div className="grid gap-12 lg:grid-cols-[55%_45%]">
          <Reveal>
            <h1
              className="text-[clamp(48px,5vw,100px)] leading-[1.04] tracking-[-0.02em]"
              style={{ fontFamily: SERIF, color: INK }}
            >
              The Intelligence
              <br />
              Layer for
              <br />
              Financial Systems
            </h1>
          </Reveal>
          <Reveal className="lg:pt-40">
            <p className="max-w-[500px] text-[19px] leading-[1.4]" style={{ color: INK }}>
              Alfie sits above the systems you already run, reads across them, and prepares the work. Insurance and
              enterprise finance today. Government next.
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
          <WorkspaceMock />
          <p className="mt-4 text-[14px]" style={{ color: GREY }}>
            Sample workspace. Currently in development.
          </p>
        </Reveal>
      </section>

      {/* Industry roll-call in place of a logo wall */}
      <section className={`${GUTTER} py-32 md:py-48`}>
        <Reveal>
          <h2
            className="mx-auto max-w-[900px] text-center text-[clamp(38px,3.4vw,64px)] leading-[1.12]"
            style={{ fontFamily: SERIF, color: INK }}
          >
            Built for the Industries That Run on Financial Complexity
          </h2>
        </Reveal>
        <div className="mx-auto mt-20 grid max-w-[1250px] grid-cols-2 gap-x-16 gap-y-14 md:grid-cols-3">
          {industries.map((name) => (
            <p key={name} className="text-center text-[24px]" style={{ fontFamily: SERIF, color: "#8B8B86" }}>
              {name}
            </p>
          ))}
        </div>
      </section>

      {/* Audience cards: textured ground, serif title, cropped image */}
      <section className={`${GUTTER} pb-28 md:pb-44`}>
        <Reveal>
          <h2
            className="text-center text-[clamp(38px,3.4vw,64px)] leading-[1.12]"
            style={{ fontFamily: SERIF, color: INK }}
          >
            One Platform, Four Product Lines
          </h2>
          <p className="mx-auto mt-6 max-w-[640px] text-center text-[18px] leading-[1.45]" style={{ color: GREY }}>
            Four ways in, one core, for organizations that operate on financial complexity.
          </p>
        </Reveal>
        <div className="mt-16 grid gap-5 lg:grid-cols-2">
          {audienceCards.map((card) => (
            <Reveal key={card.title}>
              <Link to={card.to} className="group relative block overflow-hidden rounded-[10px]">
                <img
                  src={card.ground}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover saturate-[0.5] brightness-[0.72]"
                />
                <div className="relative flex min-h-[640px] flex-col p-8 sm:p-12 lg:min-h-[820px] lg:p-16">
                  <h3 className="max-w-[420px] text-[40px] leading-[1.12]" style={{ fontFamily: SERIF, color: "#FFFFFF" }}>
                    {card.title}
                  </h3>
                  <p className="mt-5 max-w-[520px] text-[17px] leading-[1.5] text-white/85">{card.text}</p>
                  <span
                    className="mt-8 inline-flex h-12 w-fit items-center rounded-md px-5 text-[15px] font-medium text-white transition-colors group-hover:bg-white group-hover:text-black"
                    style={{ border: "1px solid rgba(255,255,255,0.7)" }}
                  >
                    Explore {card.title.replace("Alfie for ", "")}
                  </span>
                  <div className="mt-auto pt-14">
                    <img
                      src={card.image}
                      alt=""
                      loading="lazy"
                      className="aspect-[16/10] w-full rounded-t-lg object-cover saturate-[0.75]"
                    />
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CapabilityAccordion />

      {/* Centered announcement */}
      <section className={`${GUTTER} py-28 text-center md:py-44`}>
        <Reveal>
          <span
            className="inline-flex h-[22px] items-center rounded px-2 text-[11px] font-medium uppercase tracking-[0.08em]"
            style={{ border: `1px solid ${HAIRLINE}`, color: GREY }}
          >
            In development
          </span>
          <h2 className="mt-8 text-[clamp(40px,3.6vw,68px)] leading-[1.1]" style={{ fontFamily: SERIF, color: INK }}>
            Introducing Alfie
          </h2>
          <p className="mx-auto mt-6 max-w-[640px] text-[18px] leading-[1.45]" style={{ color: GREY }}>
            Ask what changed, why it changed, and what to do next. Answers grounded in the records, prepared work
            approved by a person.
          </p>
          <Link
            to="/assistant"
            className="mt-9 inline-flex h-12 items-center rounded-md px-6 text-[16px] font-medium"
            style={{ backgroundColor: INK, color: "#000000" }}
          >
            Meet the Assistant
          </Link>
        </Reveal>
        <Reveal className="mx-auto mt-20 max-w-[1320px]">
          <div className="relative overflow-hidden rounded-lg">
            <img src={gradWavePink} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover saturate-[0.55] brightness-[0.8]" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
              <p className="text-[clamp(26px,3vw,44px)] leading-[1.2]" style={{ fontFamily: SERIF, color: "#FFFFFF" }}>
                “Why is cash down this month?”
              </p>
              <p className="mt-5 max-w-[560px] text-[16px] leading-[1.5] text-white/85">
                Alfie: Receivables slipped nine days while payroll held steady. Two invoices explain most of the gap,
                and both are prepared for follow-up.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Steps as an editorial table */}
      <section className={`${GUTTER} py-28 md:py-44`}>
        <h2 className="text-[38px] font-medium leading-[1.12] md:text-[44px]" style={{ color: INK }}>
          From Data to Decisions
        </h2>
        <div className="mt-16">
          {steps.map((step) => (
            <div
              key={step.num}
              className="grid items-center gap-4 py-10 md:grid-cols-[38%_62%] md:py-12"
              style={{ borderTop: `1px solid ${HAIRLINE}` }}
            >
              <div>
                <p className="text-[20px] font-medium" style={{ color: INK }}>
                  {step.title}
                </p>
                <p className="mt-2 max-w-[440px] text-[16px] leading-[1.5]" style={{ color: GREY }}>
                  {step.text}
                </p>
              </div>
              <p className="text-[clamp(72px,7vw,120px)] leading-none md:text-right" style={{ fontFamily: SERIF, color: INK }}>
                {step.num}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust list */}
      <section className={`${GUTTER} py-28 md:py-44`}>
        <div className="grid gap-14 lg:grid-cols-[38%_50%] lg:gap-[12%]">
          <div>
            <h2 className="text-[38px] font-medium leading-[1.12] md:text-[44px]" style={{ color: INK }}>
              Enterprise-Grade
              <br />
              Controls
            </h2>
            <p className="mt-6 max-w-[440px] text-[17px] leading-[1.5]" style={{ color: GREY }}>
              Intelligence that can act is only deployable when it can account for itself. The controls are part of
              the platform, not an afterthought.
            </p>
            <Link
              to="/trust"
              className="mt-9 inline-flex h-12 items-center rounded-md px-6 text-[15px] font-medium"
              style={{ border: `1px solid ${HAIRLINE}`, color: INK }}
            >
              Visit Trust
            </Link>
          </div>
          <div>
            {trustItems.map((item) => (
              <div
                key={item}
                className="flex items-center gap-6 py-7"
                style={{ borderTop: `1px solid ${HAIRLINE}` }}
              >
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="shrink-0">
                  <path
                    d="M12 3l7 3v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V6l7-3z"
                    stroke={INK}
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  <path d="M9 12l2 2 4-4" stroke={INK} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <p className="text-[19px]" style={{ color: INK }}>
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer with CTA as its top row */}
      <footer className={`${GUTTER} pt-24`}>
        <div className="flex flex-wrap items-start justify-between gap-10 pb-20">
          <h2 className="max-w-[560px] text-[40px] leading-[1.15] md:text-[44px]" style={{ fontFamily: SERIF, color: INK }}>
            Build on the Intelligence Layer for Financial Systems
          </h2>
          <Link
            to="/contact"
            className="inline-flex h-12 items-center rounded-md px-6 text-[16px] font-medium"
            style={{ backgroundColor: INK, color: "#000000" }}
          >
            Talk to us
          </Link>
        </div>
        <div className="grid gap-12 py-16 lg:grid-cols-[38%_62%]" style={{ borderTop: `1px solid ${HAIRLINE}` }}>
          <div className="flex flex-col justify-between gap-16">
            <p className="text-[52px] leading-none" style={{ fontFamily: SERIF, color: INK }}>
              A
            </p>
            <p className="text-[14px]" style={{ color: GREY }}>
              © 2026 Alfie. Built by Renda. Currently in development.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-12 md:grid-cols-4">
            {footerCols.map((col) => (
              <div key={col.title}>
                <p className="text-[16px] font-medium" style={{ color: INK }}>
                  {col.title}
                </p>
                <ul className="mt-4">
                  {col.links.map((link) => (
                    <li key={link.label} className="leading-[32px]">
                      <Link to={link.to} className="group text-[15px] transition-colors hover:text-white" style={{ color: GREY }}>
                        {link.label}
                        <span className="opacity-0 transition-opacity group-hover:opacity-100"> →</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
