import Header from "@/components/alfie-platform/Header";
import Hero from "@/components/alfie-platform/Hero";
import Capabilities from "@/components/alfie-platform/Capabilities";
import DataToDecisions from "@/components/alfie-platform/DataToDecisions";
import Organizations from "@/components/alfie-platform/Organizations";
import BuildWithAlfieCTA from "@/components/alfie-platform/BuildWithAlfieCTA";
import AlfieFooter from "@/components/alfie-platform/AlfieFooter";
import { FONT } from "@/components/alfie-platform/InfoPage";
import { BG, INK } from "@/components/alfie-platform/design";

/* ---------------- page ---------------- */

export default function AlfiePlatform() {
  return (
    <main className="min-h-screen" style={{ fontFamily: FONT, color: INK, backgroundColor: BG }}>
      <Header />
      <Hero />
      <Capabilities />
      <DataToDecisions />
      <Organizations />
      <BuildWithAlfieCTA />
      <AlfieFooter />
    </main>
  );
}
