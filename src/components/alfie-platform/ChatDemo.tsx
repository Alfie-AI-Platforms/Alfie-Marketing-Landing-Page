import { useEffect, useState } from "react";
import { BODY, CAPTION, GREY, GREY_SMALL, LABEL } from "./design";

/* Ask Alfie, presented quietly: a typed question on a hairline,
   the answer beneath it with a grey label. No card, no glow. */

const demoScript: { q: string; a: string }[] = [
  {
    q: "Flag any transactions in Q3 that fall outside our audit thresholds.",
    a: "412 transactions reviewed. 6 exceed the $250k single-approval threshold, 2 lack supporting documentation. Prepared for auditor review.",
  },
  {
    q: "What is our estimated corporate tax exposure this quarter?",
    a: "Estimated $1.84M across three jurisdictions, up 7% on last quarter, driven by deferred revenue recognized in September.",
  },
  {
    q: "Summarize the audit trail for vendor payments over $100k.",
    a: "38 payments, 36 with complete approval chains. 2 exceptions routed to the controller with full document history attached.",
  },
];

export default function ChatDemo() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    const question = demoScript[step].q;
    let i = 0;
    setTyped("");
    setShowAnswer(false);
    const typer = window.setInterval(() => {
      i += 1;
      setTyped(question.slice(0, i));
      if (i >= question.length) {
        window.clearInterval(typer);
        window.setTimeout(() => setShowAnswer(true), 500);
      }
    }, 34);
    const next = window.setTimeout(() => setStep((s) => (s + 1) % demoScript.length), 9500);
    return () => {
      window.clearInterval(typer);
      window.clearTimeout(next);
    };
  }, [step]);

  return (
    <div>
      <p className={LABEL} style={{ color: GREY }}>
        Ask Alfie
      </p>
      <p className={`${BODY} mt-6 min-h-[68px] border-b border-white/20 pb-5 md:min-h-[102px]`}>
        {typed}
        <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[3px] animate-pulse bg-white/60" />
      </p>
      <div className={`mt-6 transition-opacity duration-700 ${showAnswer ? "opacity-100" : "opacity-0"}`}>
        <p className={LABEL} style={{ color: GREY }}>
          Alfie
        </p>
        <p className={`${BODY} mt-3`}>{demoScript[step].a}</p>
      </div>
      <p className={`${CAPTION} mt-8`} style={{ color: GREY }}>
        Coming soon.
      </p>
    </div>
  );
}
