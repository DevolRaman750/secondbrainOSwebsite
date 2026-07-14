import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./motion";
import { Brain, Folder, GraduationCap, Layers, Sparkle, LifeBuoy, Check } from "./icons";

const STACK = [
  {
    icon: Brain,
    title: "Full agency brain build",
    body: "Your entire operating system — every client account, SOP and process — built and migrated for you.",
    worth: "The core",
    core: true,
  },
  {
    icon: Folder,
    title: "Client onboarding template pack",
    body: "A repeatable way to bring on new clients that makes you look sharp from day one.",
    worth: "Wins clients faster",
  },
  {
    icon: GraduationCap,
    title: "Staff onboarding playbook",
    body: "A documented ramp for every role, so a new hire is productive in days.",
    worth: "Saves weeks of payroll",
  },
  {
    icon: Layers,
    title: "Reusable asset library",
    body: "Audits, reports and emails built once and reused across every account.",
    worth: "Kills duplicated work",
  },
  {
    icon: Sparkle,
    title: "Team adoption training",
    body: "A live session that gets the whole team actually using it — not ignoring it.",
    worth: "Guarantees usage",
  },
  {
    icon: LifeBuoy,
    title: "30-day keep-it-alive support",
    body: "I stay on to keep it current and adopted, so it never becomes a graveyard.",
    worth: "Removes the risk",
  },
];

export default function Included() {
  return (
    <section id="included" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="The complete stack"
          title={
            <>
              Everything that goes into <span className="text-gradient">the build.</span>
            </>
          }
          subtitle="One project, everything included and done for you. No modules to assemble, no template to fill in yourself."
        />

        <Stagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STACK.map((s) => (
            <StaggerItem key={s.title}>
              <div
                className={`group relative h-full overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  s.core
                    ? "border-[rgba(139,92,246,0.4)] bg-[rgba(124,58,237,0.09)]"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)]"
                }`}
              >
                {s.core && (
                  <span className="absolute right-4 top-4 rounded-full bg-gradient-to-r from-[var(--violet-deep)] to-[var(--pink)] px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wide text-white">
                    Core
                  </span>
                )}
                <div className="mb-4 inline-grid h-11 w-11 place-items-center rounded-xl border border-[var(--border-strong)] bg-[rgba(139,92,246,0.12)] text-[var(--violet)]">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-[17px] font-semibold">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[var(--fg-muted)]">{s.body}</p>
                <div className="mt-4 flex items-center gap-2 text-[13px] font-semibold text-[#c4b5fd]">
                  <Check className="h-4 w-4" />
                  {s.worth}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
