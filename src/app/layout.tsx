import Link from "next/link";

export const metadata = {
  title: "My Portfolio",
  description: "Codecamp Next.js Basics Exercise",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0 }}>
        <nav style={{ display: "flex", gap: "1.5rem", padding: "1rem 2rem", backgroundColor: "#1a1a2e" }}>
          <Link href="/" style={{ color: "#fafafa", textDecoration: "none" }}>Home</Link>
          <Link href="/about" style={{ color: "#fafafa", textDecoration: "none" }}>About</Link>
          <Link href="/projects" style={{ color: "#fafafa", textDecoration: "none" }}>Projects</Link>
          <Link href="/contact" style={{ color: "#fafafa", textDecoration: "none" }}>Contact</Link>
        </nav>
        <main style={{ padding: "2rem", maxWidth: "960px", margin: "0 auto" }}>
          {children}
        </main>
        <footer style={{ textAlign: "center", padding: "2rem", backgroundColor: "#f0f0f0", color: "#718096" }}>
          <p>&copy; 2026 My Portfolio. Built with Next.js.</p>
        </footer>
      </body>
    </html>
  );
}
