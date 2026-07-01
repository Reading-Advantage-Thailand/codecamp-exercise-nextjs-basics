// 1. Import Link from next/link (Task 1)
import Link from "next/link";

// 2. Define a projects array with: slug, title, description (Task 2)
// (Mock project data for rendering based on actual structure)
interface Project {
  slug: string;
  title: string;
  description: string;
}

const projects: Project[] = [
  {
    slug: "html-css-course",
    title: "HTML & CSS Crash Course",
    description: "A comprehensive guide to learning web design basics with HTML5 and CSS3.",
  },
  {
    slug: "nextjs-basics",
    title: "Next.js Basics Exercise",
    description: "An interactive project to practice Next.js routing, state, and dynamic pages.",
  },
];

export default function ProjectsPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Projects</h1>
      
      {/* 3. Map over projects and render cards (Task 3) */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))", gap: "20px", marginTop: "20px" }}>
        {projects.map((project) => (
          // 4. Each card should link to /projects/[slug] (Task 4)
          <Link 
            key={project.slug} 
            href={`/projects/${project.slug}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div style={{ border: "1px solid #ccc", borderRadius: "8px", padding: "15px", cursor: "pointer", transition: "box-shadow 0.2s" }}>
              <h3 style={{ color: "#89005e", margin: "0 0 10px 0" }}>{project.title}</h3>
              <p style={{ fontSize: "0.9rem", color: "#555" }}>{project.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}