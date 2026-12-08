import { Reveal } from "./Reveal";
import { Link } from "@/lib/router";
import { BODY, GRID, GREY, LABEL, LEAD, MARGIN, SECTION } from "./design";

/* Closing section: grey heading left, body right, and a bare text
   link with an arrow instead of a button. */

export default function BuildWithAlfieCTA() {
  return (
    <section className={`${MARGIN} ${SECTION}`}>
      <div className={GRID}>
        <h2 className={`${LABEL} lg:col-span-2`} style={{ color: GREY }}>
          Build with Alfie
        </h2>
        <div className="mt-6 lg:col-span-3 lg:col-start-4 lg:mt-0">
          <Reveal>
            <p className={LEAD}>
              Workspaces for insurance and enterprise finance, government in development, and APIs and SDKs for teams
              building on the same core. Deployment models designed for regulated environments, with the controls,
              residency options and audit trails financial teams are held to.
            </p>
            <p className={`${BODY} mt-10`}>
              Tell us what you are building. We are working with a small group of organizations ahead of launch.
            </p>
            <p className={`${BODY} mt-10`}>
              <Link to="/contact" className="transition-colors hover:text-[#949494]">
                Talk to us →
              </Link>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
