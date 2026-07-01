// 1. Import notFound from next/navigation (Task 1)
import { notFound } from "next/navigation";

// 2. Define the projects array (Task 2)
// (Mock project data for rendering based on actual structure)
interface Project {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
}

const projects: Project[] = [
  {
    slug: "html-css-course",
    title: "HTML & CSS Crash Course",
    description: "A comprehensive guide to learning web design basics with HTML5 and CSS3.",
    technologies: ["HTML5", "CSS3", "Flexbox"],
  },
  {
    slug: "nextjs-basics",
    title: "Next.js Basics Exercise",
    description: "An interactive project to practice Next.js routing, state, and dynamic pages.",
    technologies: ["React", "Next.js", "TypeScript"],
  },
];

// 3. Implement generateStaticParams() to pre-render all project pages (Task 3)
export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 4. Find the project by slug (Task 4)
  const project = projects.find((p) => p.slug === slug);

  // 5. If not found, call notFound() (Task 5)
  if (!project) {
    notFound();
  }

  // 6. Display: title, description, and any other project details (Task 6)
  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "#89005e" }}>{project.title}</h1>
      <p style={{ fontSize: "1.1rem", margin: "15px 0" }}>{project.description}</p>
      
      <div style={{ marginTop: "20px" }}>
        <h3>Technologies Used:</h3>
        <ul style={{ paddingLeft: "20px", marginTop: "5px" }}>
          {project.technologies.map((tech, index) => (
            <li key={index}>{tech}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}