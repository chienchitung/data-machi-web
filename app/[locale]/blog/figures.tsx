import type { ReactNode } from "react";

// MDX attributes only accept strings, so structured data arrives as JSON.
const parse = <T,>(data: string): T => JSON.parse(data) as T;

function Figure({ title, caption, children }: { title: string; caption?: string; children: ReactNode }) {
  return (
    <figure className="figure">
      <figcaption className="figure-title">{title}</figcaption>
      {children}
      {caption && <p className="figure-caption">{caption}</p>}
    </figure>
  );
}

export function DecisionPath({ title, yes, no, last, data }: { title: string; yes: string; no: string; last: string; data: string }) {
  const steps = parse<{ q: string; eg: string; a: string }[]>(data);
  return (
    <Figure title={title}>
      <ol className="decision-path">
        {steps.map((step, i) => (
          <li key={step.q} className={i === 0 ? "is-first" : undefined}>
            <div className="decision-question">
              <strong>{step.q}</strong>
              <span>{step.eg}</span>
            </div>
            <span className="decision-yes">{yes}</span>
            <span className="decision-answer">{step.a}</span>
            <span className="decision-no">{i === steps.length - 1 ? last : no}</span>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

export function DotGrids({ title, caption, data }: { title: string; caption?: string; data: string }) {
  const grids = parse<{ label: string; value: number; text: string }[]>(data);
  return (
    <Figure title={title} caption={caption}>
      <div className="dot-grids">
        {grids.map((grid) => (
          <div key={grid.label}>
            <svg viewBox="0 0 100 100" aria-hidden="true">
              {Array.from({ length: 100 }, (_, i) => (
                <circle key={i} cx={(i % 10) * 10 + 5} cy={Math.floor(i / 10) * 10 + 5} r="3.6" className={i < grid.value ? "is-on" : undefined} />
              ))}
            </svg>
            <strong>{grid.text}</strong>
            <span>{grid.label}</span>
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function TimeBars({ title, caption, unit, data }: { title: string; caption?: string; unit: string; data: string }) {
  const rows = parse<{ label: string; parts: { name: string; value: number }[] }[]>(data);
  const total = (row: (typeof rows)[number]) => row.parts.reduce((sum, part) => sum + part.value, 0);
  const max = Math.max(...rows.map(total));
  return (
    <Figure title={title} caption={caption}>
      <div className="time-bars">
        {rows.map((row) => (
          <div key={row.label}>
            <div className="time-bars-head">
              <span>{row.label}</span>
              <strong>{total(row)} {unit}</strong>
            </div>
            <div className="time-bars-track" aria-hidden="true">
              {row.parts.map((part, i) => (
                <span key={part.name} className={row.parts.length > 1 ? `series-${i + 1}` : "series-base"} style={{ width: `${(part.value / max) * 100}%` }} />
              ))}
            </div>
            {row.parts.length > 1 && (
              <ul className="time-bars-legend">
                {row.parts.map((part, i) => (
                  <li key={part.name}><i className={`series-${i + 1}`} aria-hidden="true" />{part.name} {part.value} {unit}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function GapBars({ title, caption, left, right, data }: { title: string; caption?: string; left: string; right: string; data: string }) {
  const rows = parse<{ label: string; value: number; text: string }[]>(data);
  const max = Math.max(...rows.map((row) => Math.abs(row.value)));
  return (
    <Figure title={title} caption={caption}>
      <div className="gap-bars">
        <div className="gap-bars-axis" aria-hidden="true"><span>{left}</span><span>{right}</span></div>
        {rows.map((row) => (
          <div key={row.label} className="gap-bars-row">
            <div className="gap-bars-head"><span>{row.label}</span><strong>{row.text}</strong></div>
            <div className="gap-bars-track" aria-hidden="true">
              <span className={row.value < 0 ? "is-less" : "is-more"} style={{ width: `${(Math.abs(row.value) / max) * 50}%` }} />
            </div>
          </div>
        ))}
      </div>
    </Figure>
  );
}

export function Stages({ children }: { children: ReactNode }) {
  return <div className="stages">{children}</div>;
}

export function Timeline({ children }: { children: ReactNode }) {
  return <div className="timeline">{children}</div>;
}

export function Contrast({ children }: { children: ReactNode }) {
  return <div className="contrast">{children}</div>;
}
