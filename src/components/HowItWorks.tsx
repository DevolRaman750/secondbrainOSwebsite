import SectionHeading from "./SectionHeading";
import { Reveal, Stagger, StaggerItem } from "./motion";
import { Search, Folder, Layers, GraduationCap, LifeBuoy } from "./icons";

const STEPS = [
  {
    tag: "Day 0",
    icon: Search,
    title: "Free knowledge audit",
    body: "A 20-minute call where we map where your knowledge lives, where it leaks, and what a brain would fix first. No commitment.",
  },
  {
    tag: "Days 1–5",
    icon: Folder,
    title: "Your first client hub goes live",
    body: "You hand over logins and walk away. By the end of week one, a real client account is structured and searchable — you see value in days, not at the end.",
  },
  {
    tag: "Days 6–10",
    icon: Layers,
    title: "SOPs & reusable libraries migrated",
    body: "Playbooks, report templates, audits and onboarding assets documented once and moved in — so the same work never gets rebuilt again.",
  },
  {
    tag: "Days 11–14",
    icon: GraduationCap,
    title: "Team adoption & go-live",
    body: "I run a live training session so the team actually uses it. The brain isn't a graveyard — it's where work now happens.",
  },
  {
    tag: "Day 14+",
    icon: LifeBuoy,
    title: "30 days of keep-it-alive support",
    body: "I stay on to keep it adopted and current, so it never quietly dies the way DIY Notion always does.",
  },
];

export default function HowItWorks() {
  return (
    <section id="process" className="section bg-[var(--bg-soft)]">
      <div className="container-x">
        <SectionHeading
          eyebrow="The 14-day build"
          title={
            <>
              Value in week one. <span className="text-gradient">Fully live in two.</span>
            </>
          }
          subtitle="Done-for-you and migrated — not a blank template you have to fill in yourself. That's the difference that makes it actually stick."
        />

        <div className="relative mt-16">
          {/* connecting line */}
          <div
            className="absolute left-[27px] top-2 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-[var(--violet)] via-[var(--indigo)] to-transparent md:block"
            aria-hidden
          />
          <Stagger className="space-y-5">
            {STEPS.map((s, i) => (
              <StaggerItem key={s.title}>
                <div className="relative flex gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--border-strong)] md:pl-6">
                  <div className="relative z-10 flex-none">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[var(--violet-deep)] to-[var(--indigo)] text-white shadow-[0_10px_30px_-10px_rgba(124,58,237,0.7)]">
                      <s.icon className="h-6 w-6" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-[var(--border-strong)] bg-[var(--surface-strong)] px-3 py-1 text-[12px] font-semibold tracking-wide text-[#c4b5fd]">
                        {s.tag}
                      </span>
                      <span className="font-display text-[11px] font-semibold text-[var(--fg-dim)]">
                        STEP {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3 className="font-display mt-2.5 text-xl font-semibold">{s.title}</h3>
                    <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-[var(--fg-muted)]">{s.body}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-10 text-center text-sm text-[var(--fg-dim)]">
            Zero learning curve for the owner. You hand over logins — I migrate everything.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
