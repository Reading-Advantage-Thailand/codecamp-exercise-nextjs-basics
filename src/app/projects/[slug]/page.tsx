import { notFound } from "next/navigation";
import Link from "next/link";
import { projects } from "../projectsData";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  
  if (!project) return { title: "Not Found" };
  return { title: `${project.title} | My Portfolio`, description: project.description };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div>
      <Link href="/projects" style={{ color: "#2563eb", textDecoration: "none", marginBottom: "2rem", display: "inline-block" }}>
        ← Back to Projects
      </Link>
      
      <h1 style={{ fontSize: "2.5rem", marginBottom: "1rem", marginTop: 0 }}>{project.title}</h1>
      <p style={{ fontSize: "1.25rem", color: "#4b5563", marginBottom: "2rem" }}>{project.description}</p>
      
      <div style={{ lineHeight: "1.8", color: "#374151", padding: "1.5rem", backgroundColor: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: "0.5rem" }}>
        <p style={{ margin: 0 }}>{project.content}</p>
      </div>
    </div>
  );
}
