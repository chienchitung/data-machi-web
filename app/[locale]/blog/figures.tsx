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

type FlowText = {
  start: string;
  risk: string[]; riskYes: string; riskNo: string;
  known: string[]; knownYes: string; knownNo: string;
  source: string[]; sourceLeft: string; sourceRight: string;
  steps: string[]; stepsLeft: string; stepsRight: string;
  human: string[]; rag: string[]; data: string[]; workflow: string[]; agent: string[];
};

function FlowLines({ x, y, lines, step = 15 }: { x: number; y: number; lines: string[]; step?: number }) {
  return (
    <text x={x} y={y - ((lines.length - 1) * step) / 2} textAnchor="middle" dominantBaseline="central">
      {lines.map((line, i) => <tspan key={line} x={x} dy={i === 0 ? 0 : step}>{line}</tspan>)}
    </text>
  );
}

function FlowQuestion({ x, y, lines }: { x: number; y: number; lines: string[] }) {
  return (
    <g className="flow-question">
      <path d={`M${x - 8} ${y - 54} Q${x} ${y - 60} ${x + 8} ${y - 54} L${x + 78} ${y - 6} Q${x + 86} ${y} ${x + 78} ${y + 6} L${x + 8} ${y + 54} Q${x} ${y + 60} ${x - 8} ${y + 54} L${x - 78} ${y + 6} Q${x - 86} ${y} ${x - 78} ${y - 6} Z`} />
      <FlowLines x={x} y={y} lines={lines} />
    </g>
  );
}

function FlowResult({ x, y, lines, tone }: { x: number; y: number; lines: string[]; tone: string }) {
  return (
    <g className={`flow-result is-${tone}`}>
      <rect x={x - 41} y={y - 25} width="82" height="50" rx="14" />
      <FlowLines x={x} y={y} lines={lines} />
    </g>
  );
}

function FlowLabel({ x, y, children }: { x: number; y: number; children: string }) {
  const width = [...children].reduce((sum, char) => sum + (char.charCodeAt(0) > 255 ? 11 : 6), 12);
  return (
    <g className="flow-label">
      <rect x={x - width / 2} y={y - 9} width={width} height="18" rx="9" />
      <text x={x} y={y} textAnchor="middle" dominantBaseline="central">{children}</text>
    </g>
  );
}

export function ChoiceFlow({ title, alt, data }: { title: string; alt: string; data: string }) {
  const t = parse<FlowText>(data);
  return (
    <Figure title={title}>
      <svg className="choice-flow" viewBox="0 0 360 596" role="img" aria-label={alt}>
        <defs>
          <marker id="flow-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1 1 L9 5 L1 9 Z" />
          </marker>
        </defs>
        <g className="flow-lines">
          <path d="M108 42 V64" />
          <path d="M192 126 H262" />
          <path d="M108 184 C108 212 180 196 180 222" />
          <path d="M98 284 C74 296 90 330 90 358" />
          <path d="M262 284 C286 296 270 330 270 358" />
          <path d="M50 446 C38 470 45 494 45 530" />
          <path d="M130 446 C142 470 135 494 135 530" />
          <path d="M230 446 C218 470 225 494 225 530" />
          <path d="M310 446 C322 470 315 494 315 530" />
        </g>
        <g className="flow-start"><rect x="28" y="8" width="160" height="34" rx="17" /><FlowLines x={108} y={25} lines={[t.start]} /></g>
        <FlowQuestion x={108} y={126} lines={t.risk} />
        <FlowQuestion x={180} y={284} lines={t.known} />
        <FlowQuestion x={90} y={420} lines={t.source} />
        <FlowQuestion x={270} y={420} lines={t.steps} />
        <FlowResult x={306} y={126} lines={t.human} tone="human" />
        <FlowResult x={45} y={560} lines={t.rag} tone="rag" />
        <FlowResult x={135} y={560} lines={t.data} tone="data" />
        <FlowResult x={225} y={560} lines={t.workflow} tone="workflow" />
        <FlowResult x={315} y={560} lines={t.agent} tone="agent" />
        <FlowLabel x={226} y={126}>{t.riskYes}</FlowLabel>
        <FlowLabel x={144} y={203}>{t.riskNo}</FlowLabel>
        <FlowLabel x={82} y={318}>{t.knownYes}</FlowLabel>
        <FlowLabel x={278} y={318}>{t.knownNo}</FlowLabel>
        <FlowLabel x={44} y={490}>{t.sourceLeft}</FlowLabel>
        <FlowLabel x={136} y={490}>{t.sourceRight}</FlowLabel>
        <FlowLabel x={224} y={490}>{t.stepsLeft}</FlowLabel>
        <FlowLabel x={316} y={490}>{t.stepsRight}</FlowLabel>
      </svg>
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
