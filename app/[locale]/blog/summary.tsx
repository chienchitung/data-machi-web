export function Summary({ label, children }: { label?: string; children: React.ReactNode }) {
  return (
    <aside className="blog-summary">
      {label && <span className="section-kicker blog-summary-label">{label}</span>}
      <div className="blog-summary-body">{children}</div>
    </aside>
  );
}
