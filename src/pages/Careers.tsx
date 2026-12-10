import { useMemo, useState } from "react";
import Header from "@/components/alfie-platform/Header";
import AlfieFooter from "@/components/alfie-platform/AlfieFooter";
import { Reveal } from "@/components/alfie-platform/Reveal";
import { Link } from "@/lib/router";
import gradAuroraPink from "@/assets/grad-aurora-pink.jpg";
import gradAuroraMint from "@/assets/grad-aurora-mint.jpg";
import gradSunset from "@/assets/grad-sunset.jpg";
import teamTable from "@/assets/photos/team-table.jpg";
import teamOverhead from "@/assets/photos/team-overhead.jpg";
import planning from "@/assets/photos/planning.jpg";
import engineer from "@/assets/photos/engineer.jpg";
import handshake from "@/assets/photos/handshake.jpg";

/* Careers, in the site design language and deliberately better
   than the reference: a candidate value proposition in the hero,
   honest proof points, roles early and grouped with metadata and
   working filters, a hiring process with timelines, compensation
   philosophy, FAQ, and a talent community path. No invented
   awards, headcount or testimonials. */

const INK = "#121211";
const GREY = "#6B6B66";
const GREY_SMALL = "#9A9A94";
const HAIRLINE = "#DDDAD2";
const GUTTER = "px-5 md:px-10 xl:px-32";
const SANS = "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif";

const proof = [
  { value: "3", label: "Product lines on one core" },
  { value: "4", label: "CFO office workspaces built" },
  { value: "2", label: "Languages, English and French" },
  { value: "1", label: "Team, no layers between you and the work" },
];

const values = [
  {
    num: "01",
    title: "Evidence first",
    text: "Every finding Alfie produces carries its sources. We work the same way: claims come with records, decisions come with reasons, and nobody has to take a number on faith.",
    image: gradAuroraPink,
  },
  {
    num: "02",
    title: "People decide",
    text: "Alfie prepares, people approve. Inside the team that means judgment is the job. You will own decisions early, with the context to defend them.",
    image: gradAuroraMint,
  },
  {
    num: "03",
    title: "Ship the whole thing",
    text: "Insurance, enterprise finance and government are full product lines, not demos. We build complete workspaces and put them in front of the organizations they serve.",
    image: gradSunset,
  },
];

interface Role {
  title: string;
  team: string;
  location: string;
  type: string;
}

const roles: Role[] = [
  { title: "Lead Frontend Engineer", team: "Engineering", location: "Toronto / Remote (Canada)", type: "Part-time, equity" },
  { title: "Backend Engineer", team: "Engineering", location: "Toronto / Remote (Canada)", type: "Full-time" },
  { title: "AI Engineer", team: "Engineering", location: "Toronto / Remote (Canada)", type: "Full-time" },
  { title: "Product Designer", team: "Design", location: "Toronto / Remote (Canada)", type: "Full-time" },
  { title: "Product Manager", team: "Product", location: "Toronto / Remote (Canada)", type: "Full-time" },
];

const process = [
  { num: "01", title: "Apply", text: "Send your work, not just a resume. Every application is read by a person, and you hear back either way within five business days." },
  { num: "02", title: "Conversation", text: "A call with the team you would join. What the role owns, what success looks like, and what you want from your next move." },
  { num: "03", title: "Work sample", text: "A paid, scoped piece of real work, sized in hours not days. It replaces puzzle interviews and shows both sides how we actually work." },
  { num: "04", title: "Decision", text: "References, then an offer with the full picture in writing: role, compensation, equity and how both grow. No exploding deadlines." },
];

const faqs = [
  {
    q: "Where is the team based?",
    a: "Toronto roots, remote across Canada. We write decisions down, default to async, and gather in person when the work benefits from a room.",
  },
  {
    q: "Are part-time roles real roles?",
    a: "Yes. Some of our strongest contributors work part-time with equity. Ownership and standards are the same; only the hours differ, and the path to full-time is explicit.",
  },
  {
    q: "How does equity work?",
    a: "Equity is part of every offer, with the numbers in writing before you decide: grant size, vesting, cliff and what the company would need to be worth for it to matter.",
  },
  {
    q: "How long does hiring take?",
    a: "We aim for two to three weeks from application to decision, and we tell you where you stand at each step. Silence is not a stage in our process.",
  },
  {
    q: "What if I need an accommodation?",
    a: "Tell us what you need at any point and we will arrange it. It has no bearing on how your application is judged.",
  },
];

function Roles() {
  const [query, setQuery] = useState("");
  const [team, setTeam] = useState("All teams");
  const teams = ["All teams", ...Array.from(new Set(roles.map((r) => r.team)))];
  const visible = useMemo(
    () =>
      roles.filter(
        (r) =>
          (team === "All teams" || r.team === team) &&
          r.title.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [query, team],
  );
  const grouped = teams
    .slice(1)
    .map((t) => ({ team: t, items: visible.filter((r) => r.team === t) }))
    .filter((g) => g.items.length > 0);

  return (
    <section
      id="roles"
      className={`${GUTTER} scroll-mt-24 py-28 md:py-40`}
      style={{ backgroundColor: "#000000", color: "#FAFAF8" }}
    >
      <h2 className="text-[clamp(36px,3.4vw,56px)] font-medium leading-[1.12]">
        Open Roles. <span style={{ color: "#949494" }}>Join the team building Alfie.</span>
      </h2>
      <div className="mt-14 grid gap-4 md:grid-cols-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search for a role"
          aria-label="Search for a role"
          className="h-16 rounded-md bg-transparent px-5 text-[16px] outline-none placeholder:text-[#757575]"
          style={{ border: "1px solid #2E2E2C", color: "#FAFAF8" }}
        />
        <select
          value={team}
          onChange={(e) => setTeam(e.target.value)}
          aria-label="Filter by team"
          className="h-16 appearance-none rounded-md bg-black px-5 text-[16px] outline-none"
          style={{ border: "1px solid #2E2E2C", color: "#FAFAF8" }}
        >
          {teams.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <p className="mt-6 text-[14px]" style={{ color: "#757575" }}>
        {visible.length} {visible.length === 1 ? "role" : "roles"}
      </p>
      {grouped.map((group) => (
        <div key={group.team} className="mt-12">
          <p className="text-[15px] font-medium" style={{ color: "#949494" }}>
            {group.team}
          </p>
          <div className="mt-4">
            {group.items.map((role) => (
              <Link
                key={role.title}
                to="/contact"
                className="group grid items-baseline gap-2 rounded-lg px-4 py-6 transition-colors hover:bg-white/[0.04] md:grid-cols-[45%_25%_20%_10%] md:gap-6"
                style={{ borderTop: "1px solid #2E2E2C" }}
              >
                <span className="text-[20px] font-medium">{role.title}</span>
                <span className="text-[15px]" style={{ color: "#949494" }}>
                  {role.location}
                </span>
                <span className="text-[15px]" style={{ color: "#949494" }}>
                  {role.type}
                </span>
                <span className="text-[15px] font-medium md:text-right">
                  Apply<span className="opacity-0 transition-opacity group-hover:opacity-100"> →</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      ))}
      {visible.length === 0 && (
        <p className="mt-12 text-[18px]" style={{ color: "#949494" }}>
          No roles match that search. Try another team, or write to us below.
        </p>
      )}
    </section>
  );
}

export default function Careers() {
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <main className="min-h-screen" style={{ fontFamily: SANS, backgroundColor: "#F1EFE9", color: INK }}>
      <Header light />

      <section className={`${GUTTER} pt-36 text-center md:pt-44`}>
        <Reveal>
          <p className="text-[14px] font-medium" style={{ color: GREY }}>
            Careers
          </p>
          <h1 className="mx-auto mt-8 max-w-[1100px] text-[clamp(44px,4.6vw,84px)] leading-[1.06] tracking-[-0.02em]">
            Build the Intelligence Layer <span style={{ color: GREY }}>for Financial Systems</span>
          </h1>
          <p className="mx-auto mt-8 max-w-[640px] text-[19px] leading-[1.45]" style={{ color: GREY }}>
            A small team building full product lines for insurance, enterprise finance and government. Early enough
            that your work sets the standard, established enough that it ships.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#roles"
              className="inline-flex h-14 items-center rounded-md px-7 text-[16px] font-medium"
              style={{ backgroundColor: INK, color: "#F1EFE9" }}
            >
              Explore Open Roles
            </a>
            <a
              href="#process"
              className="inline-flex h-14 items-center rounded-md px-7 text-[16px] font-medium"
              style={{ border: `1px solid ${HAIRLINE}`, color: INK }}
            >
              How Hiring Works
            </a>
          </div>
        </Reveal>
      </section>

      <Reveal className="mt-24 md:mt-32">
        <div className="flex gap-5 overflow-hidden px-5 md:px-10">
          {[teamTable, planning, teamOverhead, engineer, handshake].map((src, i) => (
            <img
              key={i}
              src={src}
              alt=""
              loading="lazy"
              className="aspect-[3/2] w-[78vw] shrink-0 rounded-lg object-cover saturate-[0.75] sm:w-[44vw] lg:w-[31vw]"
            />
          ))}
        </div>
      </Reveal>

      <section className={`${GUTTER} py-24 md:py-36`}>
        <div className="grid grid-cols-2 gap-x-10 gap-y-14 lg:grid-cols-4">
          {proof.map((item) => (
            <div key={item.label} className="pt-8" style={{ borderTop: `1px solid ${HAIRLINE}` }}>
              <p className="text-[clamp(56px,5vw,88px)] leading-none tracking-[-0.02em]">{item.value}</p>
              <p className="mt-4 max-w-[240px] text-[16px] leading-[1.45]" style={{ color: GREY }}>
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <Roles />

      <section className={`${GUTTER} py-28 md:py-40`}>
        <div className="grid gap-14 lg:grid-cols-[40%_60%]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 className="text-[clamp(36px,3.2vw,52px)] font-medium leading-[1.12]">
              Our values, <span style={{ color: GREY }}>in practice</span>
            </h2>
            <p className="mt-6 max-w-[420px] text-[17px] leading-[1.55]" style={{ color: GREY }}>
              Three commitments that show up in the product and in how the team runs. If they sound like how you
              already work, you will fit here.
            </p>
          </div>
          <div>
            {values.map((value) => (
              <div key={value.num} className="py-10 first:pt-0" style={{ borderTop: `1px solid ${HAIRLINE}` }}>
                <div className="flex items-baseline justify-between gap-6">
                  <h3 className="text-[28px] font-medium">{value.title}</h3>
                  <p className="text-[15px]" style={{ color: GREY_SMALL }}>
                    {value.num}
                  </p>
                </div>
                <p className="mt-4 max-w-[620px] text-[18px] leading-[1.55]" style={{ color: GREY }}>
                  {value.text}
                </p>
                <img
                  src={value.image}
                  alt=""
                  loading="lazy"
                  className="mt-8 aspect-[16/9] w-full rounded-lg object-cover saturate-[0.75]"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="process"
        className={`${GUTTER} scroll-mt-24 py-28 md:py-40`}
        style={{ backgroundColor: "#000000", color: "#FAFAF8" }}
      >
        <h2 className="text-[clamp(36px,3.4vw,56px)] font-medium leading-[1.12]">
          How Hiring Works. <span style={{ color: "#949494" }}>No black box.</span>
        </h2>
        <div className="mt-16">
          {process.map((step) => (
            <div
              key={step.num}
              className="grid items-center gap-4 py-10 md:grid-cols-[38%_62%] md:py-12"
              style={{ borderTop: "1px solid #2E2E2C" }}
            >
              <div>
                <p className="text-[20px] font-medium">{step.title}</p>
                <p className="mt-2 max-w-[480px] text-[16px] leading-[1.55]" style={{ color: "#949494" }}>
                  {step.text}
                </p>
              </div>
              <p className="text-[clamp(64px,6vw,104px)] leading-none tracking-[-0.02em] md:text-right">{step.num}</p>
            </div>
          ))}
        </div>
        <div className="grid gap-10 pt-16 lg:grid-cols-[38%_50%] lg:gap-[12%]">
          <h3 className="text-[30px] font-medium leading-[1.15]">
            Compensation, <span style={{ color: "#949494" }}>in the open</span>
          </h3>
          <p className="text-[18px] leading-[1.55]" style={{ color: "#949494" }}>
            Ranges are shared early, equity is explained in plain numbers, and the offer letter contains everything
            needed to decide without a follow-up call. Early-stage upside should never require faith to evaluate.
          </p>
        </div>
      </section>

      <section className={`${GUTTER} py-28 md:py-40`}>
        <div className="grid gap-14 lg:grid-cols-[38%_50%] lg:gap-[12%]">
          <h2 className="text-[clamp(36px,3.2vw,52px)] font-medium leading-[1.12]">
            Questions, <span style={{ color: GREY }}>answered</span>
          </h2>
          <div>
            {faqs.map((faq, i) => (
              <div key={faq.q} style={{ borderTop: `1px solid ${HAIRLINE}` }}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                  className="flex w-full items-baseline justify-between gap-6 py-6 text-left text-[20px] font-medium"
                  style={{ color: openFaq === i ? INK : GREY }}
                  aria-expanded={openFaq === i}
                >
                  {faq.q}
                  <span aria-hidden="true">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && (
                  <p className="max-w-[600px] pb-8 text-[17px] leading-[1.55]" style={{ color: GREY }}>
                    {faq.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`${GUTTER} pb-32 pt-8 text-center md:pb-44`}>
        <Reveal>
          <h2 className="mx-auto max-w-[820px] text-[clamp(36px,3.6vw,60px)] font-medium leading-[1.12]">
            No role that fits? <span style={{ color: GREY }}>Write to us anyway.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-[560px] text-[18px] leading-[1.5]" style={{ color: GREY }}>
            We keep a short list of people we want to work with and reach out when the right seat opens. Tell us what
            you build and where you want to take it.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-flex h-14 items-center rounded-md px-7 text-[16px] font-medium"
            style={{ backgroundColor: INK, color: "#F1EFE9" }}
          >
            Introduce Yourself
          </Link>
        </Reveal>
      </section>

      <AlfieFooter />
    </main>
  );
}
