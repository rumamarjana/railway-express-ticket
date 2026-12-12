const styles = `
.ph-root {
  --ph-ink: #14171A;
  --ph-muted: #5C646D;
  --ph-amber: #D95D1E;
  --ph-rule: rgba(20, 23, 26, 0.15);
  --ph-sans: var(--font-sans, "Geist", "Helvetica Neue", Arial, sans-serif);
  --ph-mono: var(--font-mono, "Geist Mono", "SFMono-Regular", Consolas, monospace);
  width: 100%; max-width: 900px;
  color: var(--ph-ink);
  font-family: var(--ph-sans);
}
.ph-root *, .ph-root *::before, .ph-root *::after { box-sizing: border-box; }
.ph-kicker { margin: 0 0 12px; font-family: var(--ph-mono); font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: var(--ph-amber); }
.ph-heading { margin: 0; font-size: clamp(28px, 4vw, 40px); font-weight: 650; line-height: 1.05; letter-spacing: -0.04em; }
.ph-intro { margin: 14px 0 34px; font-size: 15px; line-height: 1.6; color: var(--ph-muted); }
.ph-card { padding: 26px; border: 1px dashed var(--ph-rule); border-radius: 4px; background: #FFFFFF; }
.ph-note { margin: 0; font-size: 14px; line-height: 1.6; color: var(--ph-muted); }
`

export default function DashboardPlaceholder({
  kicker,
  title,
  description,
}: {
  kicker: string
  title: string
  description: string
}) {
  return (
    <section className="ph-root">
      <style>{styles}</style>
      <p className="ph-kicker">{kicker}</p>
      <h1 className="ph-heading">{title}</h1>
      <p className="ph-intro">{description}</p>
      <div className="ph-card">
        <p className="ph-note">This screen is not built yet. The link is here so the workspace is complete.</p>
      </div>
    </section>
  )
}
