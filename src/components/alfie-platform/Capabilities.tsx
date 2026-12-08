import { Reveal } from "./Reveal";
import capIntelligence from "@/assets/grad-aurora-pink.jpg";
import capAssistant from "@/assets/grad-aurora-mint.jpg";
import capActions from "@/assets/grad-sunset.jpg";
import capPlatform from "@/assets/grad-wave-pink.jpg";
import { BODY, GRID, GREY, LABEL, MARGIN, SECTION } from "./design";

/* Capabilities as a related-projects grid: image, then title in
   black and description in grey beneath it. No overlay text,
   no carousel, no cards. */

const capabilities = [
  {
    title: "Intelligence",
    text: "Reads across ledgers, claims, policies and documents, and reasons over the whole picture.",
    image: capIntelligence,
  },
  {
    title: "Assistant",
    text: "Conversational financial intelligence for customers, employees and finance teams.",
    image: capAssistant,
  },
  {
    title: "Actions",
    text: "Prepared work, routed for human approval, executed in authorized workflows.",
    image: capActions,
  },
  {
    title: "Platform",
    text: "APIs, SDKs and integrations for building on the same understanding.",
    image: capPlatform,
  },
];

export default function Capabilities() {
  return (
    <section id="capabilities" className={`${MARGIN} ${SECTION} scroll-mt-24`}>
      <div className={GRID}>
        <h2 className={`${LABEL} lg:col-span-2`} style={{ color: GREY }}>
          Capabilities
        </h2>
        <p className={`${BODY} mt-6 lg:col-span-3 lg:col-start-4 lg:mt-0`}>
          One layer. Four ways to build with it. The same core runs our insurance and enterprise finance workspaces,
          and every capability shares the same financial understanding underneath.
        </p>
      </div>

      <div className="mt-16 grid gap-x-10 gap-y-16 md:mt-24 lg:grid-cols-2">
        {capabilities.map((cap) => (
          <Reveal key={cap.title}>
            <img src={cap.image} alt={cap.title} loading="lazy" className="aspect-[3/2] w-full object-cover" />
            <p className={`${BODY} mt-5`}>
              {cap.title}{" "}
              <span style={{ color: GREY }}>{cap.text}</span>
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
