import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";
import { Check, ArrowRight, Shield } from "./icons";
import { BOOK_URL } from "./config";

const INCLUDES = [
  "Full agency brain, built & migrated for you",
  "Client + staff onboarding systems",
  "Reusable audit, report & email library",
  "Live team adoption training",
  "30 days of keep-it-alive support",
];

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="glow h-[360px] w-[640px] bg-[radial-gradient(ellipse,rgba(99,102,241,0.2),transparent_70%)]" />
      </div>

      <div className="container-x">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              One project. <span className="text-gradient">Custom pricing.</span>
            </>
          }
          subtitle="No self-serve tiers and no one-size-fits-all number. Your price is scoped to your agency and your client accounts — and you get it on the call."
        />

        <Reveal delay={0.1}>
          <div className="mx-auto mt-14 max-w-lg">
            <div className="gradient-border rounded-[28px] p-[1px]">
              <div className="rounded-[calc(28px-1px)] bg-[rgba(13,12,22,0.92)] p-8 sm:p-10">
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-strong)] px-3 py-1 text-[12px] font-semibold tracking-wide text-[#c4b5fd]">
                  The Agency Operating Brain
                </span>

                <div className="mt-6 flex items-end gap-3">
                  <span className="font-display text-6xl font-bold leading-none tracking-tight text-gradient">
                    Custom
                  </span>
                </div>
                <p className="mt-3 text-[15px] text-[var(--fg-muted)]">
                  Quoted on your call — scoped to your team size and number of client accounts.
                </p>

                <div className="my-7 h-px w-full bg-[var(--border)]" />

                <ul className="space-y-3.5">
                  {INCLUDES.map((i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-[rgba(139,92,246,0.16)] text-[var(--violet)]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-[15px] text-[var(--fg)]">{i}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={BOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mt-8 w-full"
                >
                  Book a Call for your quote
                  <ArrowRight className="h-4 w-4" />
                </a>

                <p className="mt-5 flex items-center justify-center gap-2 text-center text-[13px] text-[var(--fg-dim)]">
                  <Shield className="h-4 w-4 text-[var(--violet)]" />
                  Pay only when your team is actively using it.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
