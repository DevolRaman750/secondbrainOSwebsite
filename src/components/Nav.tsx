"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "./icons";
import { BOOK_URL } from "./config";

const LINKS = [
  { label: "The problem", href: "#problem" },
  { label: "The brain", href: "#solution" },
  { label: "Process", href: "#process" },
  { label: "What's inside", href: "#included" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

function Logo() {
  return (
    <a href="#top" className="flex items-center gap-2.5 group">
      <span className="relative h-10 w-10 overflow-hidden rounded-xl ring-1 ring-[var(--border-strong)] transition-transform duration-300 group-hover:scale-105">
        <Image src="/rt-logo.png" alt="RT Consulting logo" fill sizes="40px" className="object-cover" priority />
      </span>
      <span className="font-display text-[17px] font-semibold tracking-tight">
        RT<span className="text-[var(--fg-muted)]"> Consulting</span>
      </span>
    </a>
  );
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-300 ${
          scrolled ? "border-b border-[var(--border)] bg-[rgba(8,7,13,0.72)] backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <nav className="container-x flex h-[68px] items-center justify-between">
          <Logo />

          <div className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                {l.label}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              Book a Call
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] lg:hidden"
          >
            <div className="space-y-1.5">
              <span
                className={`block h-0.5 w-5 bg-[var(--fg)] transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span className={`block h-0.5 w-5 bg-[var(--fg)] transition-opacity ${open ? "opacity-0" : ""}`} />
              <span
                className={`block h-0.5 w-5 bg-[var(--fg)] transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </div>
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="container-x lg:hidden"
          >
            <div className="mt-2 rounded-2xl border border-[var(--border-strong)] bg-[rgba(13,12,22,0.96)] p-4 backdrop-blur-xl">
              <div className="flex flex-col">
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-3 text-[15px] font-medium text-[var(--fg-muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--fg)]"
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href={BOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="btn btn-primary mt-3 w-full"
                >
                  Book a Call
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
