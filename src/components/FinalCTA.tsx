import { Reveal } from "./motion";
import { ArrowRight, Check } from "./icons";
import { BOOK_URL } from "./config";

const REASSURE = ["Free · 20 minutes", "No pressure, just a plan", "Custom quote on the call"];

export default function FinalCTA() {
  return (
    <section id="book" className="section">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-[var(--border-strong)] bg-[rgba(13,12,22,0.9)] px-6 py-16 text-center sm:px-12 sm:py-20">
            {/* glow */}
            <div className="pointer-events-none absolute inset-0" aria-hidden>
              <div className="glow left-1/2 top-[-30%] h-[420px] w-[620px] -translate-x-1/2 bg-[radial-gradient(ellipse,rgba(124,58,237,0.4),transparent_70%)] opacity-80" />
              <div className="absolute inset-0 grid-bg opacity-50" />
            </div>

            <div className="relative mx-auto max-w-2xl">
              <span className="eyebrow justify-center">Sell into the moment</span>
              <h2 className="font-display mt-4 text-[clamp(2.1rem,5vw,3.4rem)] font-bold leading-[1.05] tracking-tight text-balance">
                Stop running your agency <span className="text-gradient">out of your own head.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-[clamp(1rem,2vw,1.18rem)] leading-relaxed text-[var(--fg-muted)] text-balance">
                Lost a key person, onboarding a new hire, or watched the agency wobble when you stepped away? That&apos;s
                the moment. Book a free 20-minute call and I&apos;ll map exactly what your operating brain would fix
                first.
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href={BOOK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary w-full sm:w-auto">
                  Book a Call
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#included" className="btn btn-ghost w-full sm:w-auto">
                  Review what&apos;s included
                </a>
              </div>

              <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13.5px] text-[var(--fg-dim)]">
                {REASSURE.map((t) => (
                  <li key={t} className="flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-[var(--violet)]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
