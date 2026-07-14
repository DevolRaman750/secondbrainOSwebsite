import SectionHeading from "./SectionHeading";
import { Stagger, StaggerItem } from "./motion";
import { Scatter, Clock, UserExit, Copy, Bottleneck, AlertTriangle } from "./icons";

const PROBLEMS = [
  {
    icon: Scatter,
    title: "Client knowledge is scattered per account",
    body: "Brand guides in Drive, logins in a spreadsheet, campaign notes in Slack, creative in Frame. A new person on an account loses days just hunting.",
    cost: "Lost billable hours",
  },
  {
    icon: Clock,
    title: "Onboarding a hire takes 2–3 months",
    body: "No documented playbook, so coordinators and media buyers shadow instead of ramp. You pay full salary for a fraction of the output.",
    cost: "Wasted payroll",
  },
  {
    icon: UserExit,
    title: "Knowledge walks out when people quit",
    body: "The one who knows how you report for Client X leaves — and suddenly nobody does. High junior turnover makes this a monthly risk.",
    cost: "Client risk",
  },
  {
    icon: Copy,
    title: "The same work, rebuilt every time",
    body: "Same audit, same report structure, same onboarding email — recreated from scratch across accounts. No reusable library means margin quietly bleeds.",
    cost: "Margin bleed",
  },
  {
    icon: Bottleneck,
    title: "You are the bottleneck",
    body: "Every “how do we do this again?” routes back to you. You can't take a week off without the wheels wobbling.",
    cost: "No scale, burnout",
  },
  {
    icon: AlertTriangle,
    title: "Delivery looks inconsistent to clients",
    body: "Missed follow-ups and deliverables that vary account-to-account make a sharp agency look sloppy — and sloppy churns.",
    cost: "Churn risk",
  },
];

export default function Problems() {
  return (
    <section id="problem" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Sound familiar?"
          title={
            <>
              Your agency&apos;s deliverable is knowledge.
              <br className="hidden md:block" /> Right now it&apos;s{" "}
              <span className="text-gradient">everywhere but one place.</span>
            </>
          }
          subtitle="If your agency is in the scaling-chaos phase, you feel these six things every single week."
        />

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map((p) => (
            <StaggerItem key={p.title}>
              <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--border-strong)] hover:bg-[var(--surface-strong)]">
                <div className="mb-5 inline-grid h-12 w-12 place-items-center rounded-xl border border-[var(--border-strong)] bg-[rgba(139,92,246,0.1)] text-[var(--violet)] transition-colors group-hover:text-[#c4b5fd]">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[var(--fg-muted)]">{p.body}</p>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[rgba(236,72,153,0.25)] bg-[rgba(236,72,153,0.08)] px-3 py-1 text-[12px] font-semibold text-[#f9a8d4]">
                  {p.cost}
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
