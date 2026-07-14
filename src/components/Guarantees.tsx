import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./motion";
import { Shield, Rocket } from "./icons";

const GUARANTEES = [
  {
    icon: Shield,
    kicker: "Pay-on-adoption",
    title: "You don't pay the full fee until your team is actually using it.",
    body: "The whole risk of “what if it becomes another dead Notion?” is mine, not yours. If the team isn't using it, I keep working — free — until they are. You only pay in full once it's live and adopted.",
  },
  {
    icon: Rocket,
    kicker: "14-day delivery",
    title: "Live in 14 days, or you don't pay for the delay.",
    body: "Your first client hub is live inside week one and the full brain is delivered in 14 days. If I miss that timeline for reasons on my end, the overrun is on me — you're never left waiting on the clock.",
  },
];

export default function Guarantees() {
  return (
    <section className="section bg-[var(--bg-soft)]">
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center">
        <div className="glow h-[360px] w-[720px] bg-[radial-gradient(ellipse,rgba(124,58,237,0.2),transparent_70%)]" />
      </div>
      <div className="container-x">
        <SectionHeading
          eyebrow="Risk reversal"
          title={
            <>
              An offer that feels <span className="text-gradient">stupid to say no to.</span>
            </>
          }
          subtitle="You've never worked with me before — so I carry the risk, not you."
        />

        <Stagger className="mt-14 grid gap-6 md:grid-cols-2">
          {GUARANTEES.map((g) => (
            <StaggerItem key={g.kicker}>
              <div className="gradient-border h-full rounded-3xl p-[1px]">
                <div className="h-full rounded-[calc(1.5rem-1px)] bg-[rgba(13,12,22,0.9)] p-8">
                  <div className="mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[var(--violet-deep)] via-[var(--indigo)] to-[var(--pink)] text-white shadow-[0_10px_30px_-10px_rgba(124,58,237,0.7)]">
                    <g.icon className="h-7 w-7" />
                  </div>
                  <span className="eyebrow">{g.kicker} guarantee</span>
                  <h3 className="font-display mt-3 text-2xl font-bold leading-snug">{g.title}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-[var(--fg-muted)]">{g.body}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
