const TOOLS = [
  "Notion",
  "Obsidian",
  "Slack",
  "Google Drive",
  "ClickUp",
  "Asana",
  "Monday",
  "Frame.io",
  "Dropbox",
  "Loom",
  "Google Sheets",
  "Airtable",
];

function Row() {
  return (
    <div className="marquee-track">
      {[...TOOLS, ...TOOLS].map((t, i) => (
        <div key={i} className="flex items-center gap-3 px-8">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--violet)]/60" />
          <span className="font-display whitespace-nowrap text-lg font-medium text-[var(--fg-muted)]">{t}</span>
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <section className="relative border-y border-[var(--border)] py-8">
      <p className="container-x mb-6 text-center text-[13px] font-medium uppercase tracking-[0.16em] text-[var(--fg-dim)]">
        Built on the tools your team already lives in
      </p>
      <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
        <Row />
      </div>
    </section>
  );
}
