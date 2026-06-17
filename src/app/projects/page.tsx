import Link from "next/link";
import { projects } from "./projectsData";

export const metadata = {
  title: "Projects | My Portfolio",
  description: "A showcase of my recent development projects.",
};

export default function ProjectsPage() {
  return (
    <div>
      <h1 style={{ marginBottom: "2rem" }}>Projects</h1>
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1.5rem" }}>
        {projects.map((project) => (
          <div key={project.slug} style={{ border: "1px solid #e5e7eb", borderRadius: "0.5rem", padding: "1.5rem", display: "flex", flexDirection: "column" }}>
            <h2 style={{ fontSize: "1.25rem", margin: "0 0 0.5rem 0" }}>{project.title}</h2>
            <p style={{ color: "#4b5563", marginBottom: "1.5rem", lineHeight: "1.5", flex: 1 }}>
              {project.description}
            </p>
            <Link href={`/projects/${project.slug}`} style={{ color: "#2563eb", textDecoration: "none", fontWeight: "600" }}>
              View Project →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
