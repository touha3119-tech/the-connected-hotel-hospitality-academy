import type { Lang } from "../lib/locale";

export type VisualLayout = "flow" | "matrix" | "bars" | "timeline" | "decision";

const visualLayouts: VisualLayout[] = ["flow", "matrix", "bars", "timeline", "decision"];

export function visualLayoutForKind(kind: string): VisualLayout {
  const normalized = kind.toLowerCase();
  if (/(decision|tree|risk|scenario|choice|escalation)/.test(normalized)) return "decision";
  if (/(calendar|matrix|mapping|status|controls|plans|record|grid)/.test(normalized)) return "matrix";
  if (/(kpi|dashboard|profit|economics|waterfall|accuracy|funnel|portfolio)/.test(normalized)) return "bars";
  if (/(timeline|journey|cycle|sequence|lifecycle|handover|governance|workflow|flow)/.test(normalized)) return "timeline";
  let hash = 0;
  for (const character of normalized) hash = (hash * 31 + character.charCodeAt(0)) % visualLayouts.length;
  return visualLayouts[hash];
}

export function visualModeLabel(lang: Lang, layout: VisualLayout): string {
  const labels = lang === "en"
    ? { flow: "Process map", matrix: "Comparison view", bars: "Performance view", timeline: "Operating timeline", decision: "Decision path" }
    : { flow: "Carte du processus", matrix: "Vue comparative", bars: "Vue performance", timeline: "Chronologie opérationnelle", decision: "Chemin de décision" };
  return labels[layout];
}

export function visualModeSubline(lang: Lang, layout: VisualLayout): string {
  const labels = lang === "en"
    ? { flow: "How the work connects", matrix: "What to compare", bars: "What to measure", timeline: "When the action happens", decision: "How to choose and escalate" }
    : { flow: "Comment le travail se relie", matrix: "Ce qu'il faut comparer", bars: "Ce qu'il faut mesurer", timeline: "Quand l'action se produit", decision: "Comment choisir et escalader" };
  return labels[layout];
}

type Props = {
  lang: Lang;
  title: string;
  description: string;
  labels: string[];
  layout?: VisualLayout;
  className?: string;
  flowClassName?: string;
};

const layoutLabels = (lang: Lang) => lang === "en"
  ? ["Purpose", "Control", "Owner", "Measure", "Action"]
  : ["But", "Contrôle", "Responsable", "Mesure", "Action"];

const layoutVerbs = (lang: Lang) => lang === "en"
  ? ["Frame", "Prepare", "Deliver", "Review", "Improve"]
  : ["Cadrer", "Préparer", "Délivrer", "Revoir", "Améliorer"];

export function DiverseLessonVisual({
  lang,
  title,
  description,
  labels,
  layout = "flow",
  className = "",
  flowClassName = "",
}: Props) {
  const safeLabels = labels.slice(0, 5);
  const lenses = layoutLabels(lang);
  const verbs = layoutVerbs(lang);
  const classes = ["hotel-management-visual-art", "lesson-visual-diverse", `lesson-visual-layout-${layout}`, className].filter(Boolean).join(" ");

  return (
    <figure className={classes} aria-label={title}>
      <div className="hotel-management-visual-head">
        <span>{lang === "en" ? "VISUAL GUIDE" : "GUIDE VISUEL"}</span>
        <strong>{title}</strong>
      </div>
      <div className="hotel-management-visual-body" role="img" aria-label={`${title}: ${safeLabels.join(", ")}`}>
        {layout === "flow" && (
          <div className={`hotel-management-flow ${flowClassName}`.trim()}>
            {safeLabels.map((label, index) => (
              <div className={index === 0 ? "is-start" : index === safeLabels.length - 1 ? "is-end" : ""} key={label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{label}</strong>
              </div>
            ))}
          </div>
        )}

        {layout === "matrix" && (
          <div className="visual-diverse-matrix">
            {safeLabels.map((label, index) => (
              <div key={label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{label}</strong>
                <small>{lenses[index]}</small>
              </div>
            ))}
          </div>
        )}

        {layout === "bars" && (
          <div className="visual-diverse-bars">
            {safeLabels.map((label, index) => {
              const value = [78, 58, 86, 66, 92][index];
              return (
                <div className="visual-diverse-bar-row" key={label}>
                  <span>{label}</span>
                  <div className="visual-diverse-bar-track"><i style={{ width: `${value}%` }} /></div>
                  <strong>{value}</strong>
                </div>
              );
            })}
          </div>
        )}

        {layout === "timeline" && (
          <div className="visual-diverse-timeline">
            {safeLabels.map((label, index) => (
              <div className={index === 2 ? "is-focus" : ""} key={label}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{label}</strong>
                <small>{verbs[index]}</small>
              </div>
            ))}
          </div>
        )}

        {layout === "decision" && (
          <div className="visual-diverse-decision">
            <div className="visual-diverse-decision-signal">
              <span>{lang === "en" ? "READ" : "LIRE"}</span>
              <strong>{safeLabels[0]}</strong>
              <small>{lenses[0]}</small>
            </div>
            <div className="visual-diverse-decision-path">
              {safeLabels.slice(1).map((label, index) => (
                <div key={label}><span>{String(index + 2).padStart(2, "0")}</span><strong>{label}</strong></div>
              ))}
            </div>
            <div className="visual-diverse-decision-result">
              <span>{lang === "en" ? "DO" : "AGIR"}</span>
              <strong>{safeLabels[safeLabels.length - 1]}</strong>
              <small>{lenses[lenses.length - 1]}</small>
            </div>
          </div>
        )}
      </div>
      <figcaption>{description}</figcaption>
    </figure>
  );
}
