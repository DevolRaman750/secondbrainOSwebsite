import SectionHeading from "./SectionHeading";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Folder, Layers, GraduationCap, Search, ArrowRight, Check } from "./icons";
import AnimatedBrain from "./AnimatedBrain";
import { BOOK_URL } from "./config";

const PILLARS = [
  {
    icon: Folder,
    title: "One hub per client",
    body: "Brand, logins, calendars, reporting and campaign history — every account in a consistent, searchable structure.",
  },
  {
    icon: GraduationCap,
    title: "Playbooks & SOPs",
    body: "How your agency actually does the work, documented once. New hires follow a path instead of shadowing.",
  },
  {
    icon: Layers,
    title: "Reusable asset library",
    body: "Audits, report templates, onboarding emails — built once, reused forever. No more rebuilding from scratch.",
  },
  {
    icon: Search,
    title: "Ask-anything search",
    body: "“How do we report for Client X?” returns the answer in seconds — for anyone on the team, not just you.",
  },
];

const OUTCOMES = [
  "New hires productive in days, not months",
  "Consistent delivery clients rave about",
  "Knowledge that stays when people leave",
  "Less duplicated work → better margin",
  "You stop being the bottleneck",
];

export default function Solution() {
  return (
    <section id="solution" className="section">
      <div className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 flex justify-center">
        <div className="glow h-[380px] w-[680px] bg-[radial-gradient(ellipse,rgba(99,102,241,0.22),transparent_70%)]" />
      </div>

      <div className="container-x">
        <SectionHeading
          eyebrow="The fix"
          title={
            <>
              Not “an organized Notion.” <span className="text-gradient">An operating brain.</span>
            </>
          }
          subtitle="I take everything scattered across your tools and migrate it into one system your whole team can search — so the agency runs on process, not on you."
        />

        {/* Rotating brain + outcomes */}
        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="order-2 lg:order-1">
            <AnimatedBrain />
          </Reveal>

          <Reveal delay={0.1} className="order-1 lg:order-2">
            <div className="gradient-border rounded-3xl p-[1px]">
              <div className="rounded-[calc(1.5rem-1px)] bg-[rgba(13,12,22,0.85)] p-8">
                <span className="eyebrow">The dream outcome</span>
                <h3 className="font-display mt-3 text-2xl font-bold leading-snug">
                  An agency that runs without you living inside it.
                </h3>
                <ul className="mt-6 space-y-3.5">
                  {OUTCOMES.map((o) => (
                    <li key={o} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-[rgba(139,92,246,0.16)] text-[var(--violet)]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-[15px] text-[var(--fg)]">{o}</span>
                    </li>
                  ))}
                </ul>
                <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8 w-full">
                  Show me my brain
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Pillars */}
        <Stagger className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <StaggerItem key={p.title}>
              <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)]">
                <div className="mb-4 inline-grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[var(--violet-deep)] to-[var(--indigo)] text-white">
                  <p.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-[17px] font-semibold">{p.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--fg-muted)]">{p.body}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
