export type RagStatus = "healthy" | "warning" | "critical";
export type CardKind = "project" | "feed" | "asset";

export type Project = {
  id: string;
  title: string;
  kind: CardKind;
  status: RagStatus;
  lastUpdate: string; // ISO date string
  failedCount: number;
  link: string;
};

const STATUS: Record<RagStatus, { color: string; label: string }> = {
  healthy:  { color: "green",   label: "Healthy" },
  warning:  { color: "#FFBF00", label: "Warning" },
  critical: { color: "red",     label: "Failing" },
};

export function ProjectCard({ project }: { project: Project }) {
  const { title, kind, status, lastUpdate, failedCount, link } = project;

  return (
    <div
      className="card"
      style={{ backgroundColor: STATUS[status].color }}
      onClick={() => window.open(link, "_blank")}
    >
      <div className="card-top">
        <h3>{title}</h3>
        <span className="card-kind">{kind}</span>
      </div>

      <div className="card-bottom">
        <div className="card-status">
          <span className="fail-badge" title={`${failedCount} failing`}>
            {failedCount}
          </span>
          <span>{STATUS[status].label}</span>
        </div>
        <span className="card-date">
          {new Date(lastUpdate).toLocaleString([], {
            dateStyle: "short",
            timeStyle: "short",
          })}
        </span>
      </div>
    </div>
  );
}