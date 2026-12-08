import InfoPage from "@/components/alfie-platform/InfoPage";
import { Link } from "@/lib/router";
import { BODY, GRID, GREY, LABEL } from "@/components/alfie-platform/design";

/* Contact: staged ahead of launch. Direct contact details publish
   here at launch. */

export default function Contact() {
  return (
    <InfoPage
      title="Talk to us"
      intro="Tell us what you are building, and where financial intelligence would change the work."
    >
      <section className="mt-24 md:mt-36">
        <div className={GRID}>
          <h2 className={`${LABEL} lg:col-span-2`} style={{ color: GREY }}>
            Early organizations
          </h2>
          <div className={`${BODY} mt-6 space-y-8 lg:col-span-3 lg:col-start-4 lg:mt-0`}>
            <p>
              We are working with a small group of organizations ahead of launch: financial institutions, insurers,
              enterprises and public sector teams with complex financial operations.
            </p>
            <p>
              Direct contact details will be published here at launch. Until then, the fastest route to the team is
              through{" "}
              <Link
                to="/about"
                className="underline decoration-[#111111]/30 underline-offset-4 transition-colors hover:text-[#8A8A8A] hover:decoration-[#8A8A8A]"
              >
                Renda
              </Link>
              , the company building Alfie.
            </p>
          </div>
        </div>
      </section>
    </InfoPage>
  );
}
