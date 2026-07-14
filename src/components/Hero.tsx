"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Search, Sparkle, Check } from "./icons";
import { BOOK_URL } from "./config";

const EASE = [0.16, 1, 0.3, 1] as const;

const NODES = [
  { label: "Client · Northwind", tag: "Brand guide", x: "6%", y: "14%", d: 0.1 },
  { label: "SOP · Monthly report", tag: "Playbook", x: "58%", y: "8%", d: 0.25 },
  { label: "Onboarding · Media buyer", tag: "14-day ramp", x: "70%", y: "58%", d: 0.4 },
  { label: "Asset library · Audits", tag: "Reusable", x: "2%", y: "62%", d: 0.55 },
];

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="relative overflow-hidden pt-[68px]">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 grid-bg" aria-hidden />
      <motion.div
        aria-hidden
        className="glow left-[-8%] top-[-6%] h-[420px] w-[420px] bg-[radial-gradient(circle,rgba(124,58,237,0.55),transparent_70%)]"
        animate={reduce ? undefined : { x: [0, 40, 0], y: [0, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="glow right-[-10%] top-[6%] h-[460px] w-[460px] bg-[radial-gradient(circle,rgba(236,72,153,0.4),transparent_70%)]"
        animate={reduce ? undefined : { x: [0, -50, 0], y: [0, 40, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="glow left-[30%] top-[40%] h-[500px] w-[500px] bg-[radial-gradient(circle,rgba(99,102,241,0.32),transparent_70%)]"
        animate={reduce ? undefined : { x: [0, 30, 0], y: [0, -30, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="container-x relative pb-24 pt-16 md:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <motion.a
            href={BOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[13px] font-medium text-[var(--fg-muted)]"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--pink)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--pink)]" />
            </span>
            Now booking new agency builds
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE, delay: 0.08 }}
            className="font-display mt-6 text-[clamp(2.6rem,7vw,4.7rem)] font-bold leading-[1.02] tracking-tight text-balance"
          >
            Your agency&apos;s entire brain.
            <br />
            <span className="text-gradient">One searchable place.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE, delay: 0.16 }}
            className="mx-auto mt-6 max-w-2xl text-[clamp(1.05rem,2.2vw,1.28rem)] leading-relaxed text-[var(--fg-muted)] text-balance"
          >
            Every client account, SOP, playbook and process — migrated into one operating brain in{" "}
            <span className="text-[var(--fg)]">14 days</span>. So new hires ramp in days, delivery never slips,
            and the business stops living in your head.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE, delay: 0.24 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto">
              Book a Call
              <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#solution" className="btn btn-ghost w-full sm:w-auto">
              See what you get
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.36 }}
            className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] text-[var(--fg-dim)]"
          >
            {["Live in 14 days", "Done-for-you & migrated", "Pay only when your team uses it"].map(
              (t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[var(--violet)]" />
                  {t}
                </li>
              )
            )}
          </motion.ul>
        </div>

        {/* Product mock */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 0.3 }}
          className="relative mx-auto mt-16 max-w-4xl"
        >
          <div className="gradient-border overflow-hidden rounded-3xl p-[1px]">
            <div className="relative rounded-[calc(1.5rem-1px)] bg-[rgba(13,12,22,0.9)] p-4 sm:p-6">
              {/* window chrome */}
              <div className="mb-5 flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]/70" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]/70" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]/70" />
                <div className="ml-3 hidden text-xs text-[var(--fg-dim)] sm:block">agency-brain / search</div>
              </div>

              {/* dashboard caption */}
              <p className="mb-4 text-[15px] leading-snug text-[var(--fg-muted)] sm:text-[16px]">
                Every SOP, client, and process —{" "}
                <span className="font-semibold text-[var(--fg)]">
                  out of your team&apos;s heads and into one AI system you can actually search.
                </span>
              </p>

              {/* search bar */}
              <div className="glass-strong flex items-center gap-3 rounded-2xl px-4 py-3.5">
                <Search className="h-5 w-5 text-[var(--violet)]" />
                <span className="text-[15px] text-[var(--fg-muted)]">
                  How do we do monthly reporting for Northwind?
                </span>
                <span className="ml-auto hidden items-center gap-1 rounded-md border border-[var(--border-strong)] px-2 py-1 text-[11px] text-[var(--fg-dim)] sm:flex">
                  <Sparkle className="h-3 w-3" /> Ask brain
                </span>
              </div>

              {/* canvas with floating nodes */}
              <div className="relative mt-4 h-64 overflow-hidden rounded-2xl border border-[var(--border)] bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.14),transparent_60%)] sm:h-72">
                <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
                {NODES.map((n) => (
                  <motion.div
                    key={n.label}
                    className="absolute"
                    style={{ left: n.x, top: n.y }}
                    animate={reduce ? undefined : { y: [0, -10, 0] }}
                    transition={{ duration: 5 + n.d * 4, repeat: Infinity, ease: "easeInOut", delay: n.d }}
                  >
                    <div className="glass-strong rounded-xl px-3.5 py-2.5 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]">
                      <div className="text-[13px] font-semibold">{n.label}</div>
                      <div className="mt-1 inline-block rounded-md bg-[rgba(139,92,246,0.16)] px-1.5 py-0.5 text-[10.5px] font-medium text-[#c4b5fd]">
                        {n.tag}
                      </div>
                    </div>
                  </motion.div>
                ))}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
                  <div className="glass flex items-center gap-2 rounded-full px-4 py-2 text-[13px] text-[var(--fg-muted)]">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-[var(--violet)] to-[var(--pink)]">
                      <Sparkle className="h-3 w-3 text-white" />
                    </span>
                    Answer sourced from 4 client docs · updated 2h ago
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
