import type { CSSProperties } from "react";
import type { IconType } from "react-icons";
import {
  FiDatabase,
  FiFileText,
  FiGitBranch,
  FiLayout,
  FiMonitor,
  FiServer,
  FiSmartphone,
  FiUploadCloud,
} from "react-icons/fi";

type Stage = { label: string; tools: string; icon: IconType };

const STAGES: Stage[] = [
  { label: "SRS", tools: "Scope · specs", icon: FiFileText },
  { label: "Design", tools: "Architecture", icon: FiLayout },
  { label: "Frontend", tools: "React · Next.js", icon: FiMonitor },
  { label: "Mobile", tools: "Flutter · Dart", icon: FiSmartphone },
  { label: "Backend", tools: "Node · Express", icon: FiServer },
  { label: "Database", tools: "Postgres · Mongo", icon: FiDatabase },
  { label: "CI / CD", tools: "GitHub Actions", icon: FiGitBranch },
  { label: "Deploy", tools: "VPS · Stores", icon: FiUploadCloud },
];

/*
 * Sequential walk-through (see .pipe-* in globals.css): each stage lights up
 * for one step, a pulse travels the connector to the next stage, which then
 * lights while the previous one dims. Every element runs the same 8-step
 * cycle, offset by its index via --i.
 */
export function HeroPipeline() {
  return (
    <figure className="w-full">
      <figcaption className="mb-5 flex items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        <span className="h-px w-8 bg-border-strong" />
        SRS to deployment · end to end
        <span className="h-px w-8 bg-border-strong" />
      </figcaption>

      <ol className="grid grid-cols-4 gap-y-7 lg:grid-cols-8">
        {STAGES.map((s, i) => (
          <StageNode
            key={s.label}
            stage={s}
            index={i}
            last={i === STAGES.length - 1}
            // 4th node ends the first row below lg, so its connector only exists on lg.
            rowEnd={i === 3}
          />
        ))}
      </ol>
    </figure>
  );
}

function StageNode({
  stage,
  index,
  last,
  rowEnd,
}: {
  stage: Stage;
  index: number;
  last: boolean;
  rowEnd: boolean;
}) {
  const Icon = stage.icon;
  const vars = { "--i": index } as CSSProperties;

  return (
    <li className="relative flex flex-col items-center px-1 text-center" style={vars}>
      {!last && (
        <div
          aria-hidden
          className={`pipe-connector pointer-events-none absolute left-[calc(50%+24px)] top-6 h-px w-[calc(100%-48px)] ${
            rowEnd ? "hidden lg:block" : ""
          }`}
        >
          <div className="pipe-track absolute inset-0" />
          <span className="pipe-comet" />
        </div>
      )}

      <span className="pipe-node relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-xl border text-lg">
        <Icon aria-hidden />
      </span>
      <span className="pipe-label mt-3 text-[13px] font-semibold leading-tight">
        {stage.label}
      </span>
      <span className="mt-1 font-mono text-[10px] leading-tight tracking-wide text-muted">
        {stage.tools}
      </span>
    </li>
  );
}
