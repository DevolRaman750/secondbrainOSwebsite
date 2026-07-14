import Image from "next/image";
import { Linkedin, XSocial } from "./icons";
import { BOOK_URL } from "./config";

const NAV = [
  { label: "The problem", href: "#problem" },
  { label: "The brain", href: "#solution" },
  { label: "Process", href: "#process" },
  { label: "What's inside", href: "#included" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)]">
      <div className="container-x py-14">
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="relative h-10 w-10 overflow-hidden rounded-xl ring-1 ring-[var(--border-strong)]">
                <Image src="/rt-logo.png" alt="RT Consulting logo" fill sizes="40px" className="object-cover" />
              </span>
              <span className="font-display text-[17px] font-semibold tracking-tight">RT Consulting</span>
            </div>
            <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--fg-muted)]">
              Operating brains for marketing agencies. One searchable system for every client, SOP and playbook —
              built in 14 days, so your agency runs without living in your head.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="LinkedIn"
                className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="X"
                className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
              >
                <XSocial className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="flex gap-16">
            <div>
              <h4 className="font-display text-sm font-semibold text-[var(--fg)]">Explore</h4>
              <ul className="mt-4 space-y-3">
                {NAV.map((n) => (
                  <li key={n.href}>
                    <a
                      href={n.href}
                      className="text-[14px] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-semibold text-[var(--fg)]">Get started</h4>
              <ul className="mt-4 space-y-3">
                <li>
                  <a
                    href={BOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[14px] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                  >
                    Book a Call
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:btwraman2709@gmail.com"
                    className="text-[14px] text-[var(--fg-muted)] transition-colors hover:text-[var(--fg)]"
                  >
                    Email us
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[var(--border)] pt-6 text-[13px] text-[var(--fg-dim)] sm:flex-row">
          <p>© {new Date().getFullYear()} RT Consulting. All rights reserved.</p>
          <p>Operating brains for marketing agencies.</p>
        </div>
      </div>
    </footer>
  );
}
