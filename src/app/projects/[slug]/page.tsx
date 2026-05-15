// TODO: Import notFound from next/navigation

// TODO: Define the same projects array (or import from a shared data file)

// TODO: Implement generateStaticParams() to pre-render all project pages

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // TODO: Find the project by slug
  // TODO: If not found, call notFound()
  // TODO: Display: title, description, and any other project details

  return (
    <div>
      <h1>Project: {slug}</h1>
      <p>TODO: Find and display the project details for slug "{slug}".</p>
    </div>
  );
}
