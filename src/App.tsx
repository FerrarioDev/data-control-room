import { ProjectCard, type Project} from "./components/card";
import "./App.css";

const projects: Project[] = [
  { id: "jpm", title: "JP Morgan", kind: "project", status: "healthy",
    lastUpdate: "2026-11-29T08:30:00Z", failedCount: 0, link: "https://www.google.com" },
  { id: "hsbc", title: "HSBC", kind: "project", status: "warning",
    lastUpdate: "2026-11-28T22:10:00Z", failedCount: 2, link: "https://www.google.com" },
  { id: "ubs", title: "UBS", kind: "project", status: "critical",
    lastUpdate: "2026-11-27T04:00:00Z", failedCount: 5, link: "https://www.google.com" },
];

function App() {
  return (
    <>
    <div className="top-bar">
      <h2>Control Room</h2>
    </div>
    <div className="container">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
    </>
  );
}

export default App;