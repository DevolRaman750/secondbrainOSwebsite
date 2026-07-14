import { Reveal } from "./motion";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
}) {
  const alignCls = align === "center" ? "mx-auto text-center items-center" : "text-left items-start";
  return (
    <div className={`flex max-w-2xl flex-col ${alignCls}`}>
      <Reveal>
        <span className="eyebrow">
          <span className="h-px w-6 bg-gradient-to-r from-[var(--violet)] to-transparent" />
          {eyebrow}
        </span>
      </Reveal>
      <Reveal delay={0.06}>
        <h2 className="font-display mt-4 text-[clamp(2rem,4.5vw,3.1rem)] font-bold leading-[1.06] tracking-tight text-balance">
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.12}>
          <p className="mt-5 text-[clamp(1rem,2vw,1.15rem)] leading-relaxed text-[var(--fg-muted)] text-balance">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
