import type { ReactNode } from "react";
import { useInView } from "@/hooks/use-in-view";

/* Quiet fade as content enters the viewport. No movement,
   no parallax, in keeping with the page philosophy. */

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-opacity duration-[900ms] ease-out ${inView ? "opacity-100" : "opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}
