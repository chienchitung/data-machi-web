/* Each cover is drawn from something specific in its article. */
const DARK = "#0d7134";
const SOFT = "#a9d3b8";
const PAPER = "#f7faf8";
const ORANGE = "#d97706";

const wrap = (body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 240" width="320" height="240">${body}</svg>`;

const line = (d: string, color = DARK, width = 4) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="square"/>`;

// 100 tasks, 42 of which succeed three times in a row.
function metrics() {
  let out = "";
  for (let i = 0; i < 100; i++) {
    const x = 79 + (i % 10) * 18;
    const y = 39 + Math.floor(i / 10) * 18;
    out += i < 42 ? `<circle cx="${x}" cy="${y}" r="6" fill="${DARK}"/>` : `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="${SOFT}" stroke-width="2"/>`;
  }
  return out;
}

// One question, three possible answers.
const decision =
  line("M160 30V62M160 118V146M160 146H70V176M160 146H250V176M160 146V176") +
  `<path d="M160 60 206 90 160 120 114 90Z" fill="${PAPER}" stroke="${DARK}" stroke-width="4"/>` +
  `<rect x="42" y="176" width="56" height="34" fill="${SOFT}"/><rect x="132" y="176" width="56" height="34" fill="${SOFT}"/><rect x="222" y="176" width="56" height="34" fill="${DARK}"/>`;

// 95% reliability compounded over ten steps.
function compounding() {
  let out = "";
  for (let i = 0; i < 10; i++) {
    const h = 170 * 0.95 ** (i + 1);
    out += `<rect x="${51 + i * 22}" y="35" width="14" height="170" fill="${SOFT}" opacity=".45"/>`;
    out += `<rect x="${51 + i * 22}" y="${(205 - h).toFixed(1)}" width="14" height="${h.toFixed(1)}" fill="${DARK}"/>`;
  }
  return out;
}

// The written rule, and the notes a senior colleague adds around it.
const margins =
  `<rect x="62" y="34" width="122" height="172" fill="${PAPER}"/>` +
  line("M82 64H164M82 88H164M82 112H140M82 152H164M82 176H128", SOFT) +
  line("M140 112C176 112 178 78 210 78M128 176C172 176 176 150 210 150", DARK, 3) +
  line("M210 66H262M210 78H248M210 90H256M210 138H262M210 150H240M210 162H254", DARK, 3);

// A path that leaves the box it was meant to stay in.
const escape =
  `<path d="M176 60H60V190H196V122" fill="none" stroke="${DARK}" stroke-width="4"/>` +
  `<path d="M90 160H124V128H94V96H150V136H176V90H266" fill="none" stroke="${ORANGE}" stroke-width="4"/>` +
  `<circle cx="90" cy="160" r="7" fill="${ORANGE}"/><path d="M256 80 266 90 256 100" fill="none" stroke="${ORANGE}" stroke-width="4"/>`;

// Felt 20% faster, measured 19% slower.
const gap =
  line("M160 40V200", SOFT) +
  `<rect x="60" y="74" width="100" height="34" fill="${SOFT}"/><rect x="160" y="132" width="95" height="34" fill="${DARK}"/>`;

const fallback = line("M80 72H240M80 104H240M80 136H240M80 168H176", DARK);

const covers: Record<string, string> = {
  "ai-evaluation-metrics-2026": metrics(),
  "rag-workflow-or-agent-2026": decision,
  "enterprise-ai-agent-landscape-2026": compounding(),
  "tacit-knowledge-ai-agent-moat-2026": margins,
  "openai-hugging-face-agent-incident-2026": escape,
  "prove-ai-results-2026": gap,
};

export function coverSvg(slug: string) {
  return wrap(covers[slug] ?? fallback);
}

export function BlogCoverArt({ slug }: { slug: string }) {
  return <span className="blog-cover" aria-hidden="true" dangerouslySetInnerHTML={{ __html: coverSvg(slug) }} />;
}
