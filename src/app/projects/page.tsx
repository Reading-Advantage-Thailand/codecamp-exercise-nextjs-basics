import Link from "next/link";

const projects = [
  { slug: "portfolio", title: "Portfolio Website", description: "A responsive personal portfolio built with HTML and CSS." },
  { slug: "task-manager", title: "Task Manager", description: "A React task management app with localStorage persistence." },
  { slug: "data-dashboard", title: "Data Dashboard", description: "An API-driven dashboard fetching data from public REST APIs." },
];

export default function ProjectsPage() {
  return (
    <div>
      <h1>Projects</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem", marginTop: "1rem" }}>
        {projects.map((project) => (
          <Link key={project.slug} href={`/projects/${project.slug}`} style={{ textDecoration: "none", color: "inherit" }}>
            <div style={{ border: "1px solid #e2e8f0", borderRadius: "0.5rem", padding: "1.5rem", background: "white" }}>
              <h3>{project.title}</h3>
              <p style={{ color: "#718096" }}>{project.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
