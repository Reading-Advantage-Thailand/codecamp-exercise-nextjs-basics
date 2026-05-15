import { notFound } from "next/navigation";

const projects = [
  { slug: "portfolio", title: "Portfolio Website", description: "A responsive personal portfolio built with HTML and CSS.", tech: ["HTML", "CSS", "JavaScript"] },
  { slug: "task-manager", title: "Task Manager", description: "A React task management app with localStorage persistence.", tech: ["React", "TypeScript", "Next.js"] },
  { slug: "data-dashboard", title: "Data Dashboard", description: "An API-driven dashboard fetching data from public REST APIs.", tech: ["Next.js", "TypeScript", "Fetch API"] },
];

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <div>
      <h1>{project.title}</h1>
      <p style={{ marginBottom: "1rem" }}>{project.description}</p>
      <h3>Technologies</h3>
      <ul>
        {project.tech.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
