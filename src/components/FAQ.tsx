"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { Reveal } from "./motion";
import { Plus } from "./icons";

const FAQS = [
  {
    q: "Isn't my team already using AI for this?",
    a: "Your team uses AI to create — copy, creative, code. I help you not lose what you create. More AI use means more scattered outputs across more tools, not less chaos. Your AI adoption is the opening for this, not the obstacle.",
  },
  {
    q: "We already have Notion and it's half-dead. Why would this be different?",
    a: "Because that's exactly what happens to DIY. Templates die when nobody migrates the real content or drives the team to use it. This is done-for-you and migrated, with a live adoption training and 30 days of keep-it-alive support — the three things that make it actually stick.",
  },
  {
    q: "How is this different from hiring an operations person?",
    a: "It's a fraction of the cost, it's live in 14 days instead of months, and there's no salary, no ramp and no turnover risk. In fact, I build the exact system your future ops hire would need anyway — so you're ready when you do hire.",
  },
  {
    q: "What if my team just won't use it?",
    a: "Then you don't pay the full fee. The pay-on-adoption guarantee means I keep working — free — until your team is actively using it. The risk of a dead system is mine, not yours.",
  },
  {
    q: "Notion or Obsidian — which do you build on?",
    a: "Whichever fits your stack. Delivery is on Notion or Obsidian plus light automation, built inside your own workspace so you fully own it.",
  },
  {
    q: "What does it actually cost?",
    a: "A custom project fee, scoped to your agency and quoted on the call. There are no public tiers — you'll know the exact number before you commit anything.",
  },
  {
    q: "What do I have to do during the build?",
    a: "Hand over logins and show up for one short training session. I migrate everything — there's zero learning curve for you as the owner.",
  },
];

function Item({ q, a, isOpen, onToggle }: { q: string; a: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors hover:border-[var(--border-strong)]">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-display text-[16px] font-semibold sm:text-[17px]">{q}</span>
        <span
          className={`grid h-8 w-8 flex-none place-items-center rounded-full border border-[var(--border-strong)] text-[var(--violet)] transition-transform duration-300 ${
            isOpen ? "rotate-45 bg-[rgba(139,92,246,0.14)]" : ""
          }`}
        >
          <Plus className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-[14.5px] leading-relaxed text-[var(--fg-muted)]">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Questions" title="The honest answers." />
        <Reveal delay={0.1}>
          <div className="mx-auto mt-12 max-w-3xl space-y-3">
            {FAQS.map((f, i) => (
              <Item key={f.q} q={f.q} a={f.a} isOpen={open === i} onToggle={() => setOpen(open === i ? null : i)} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
