// 1. Import Link from next/link (Task 1)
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
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        
        {/* 2. Add a <nav> with Links to: /, /about, /projects, /contact (Task 2) */}
        <nav style={{ backgroundColor: "#333", padding: "1rem", display: "flex", gap: "20px" }}>
          <Link href="/" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Home</Link>
          <Link href="/about" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>About</Link>
          <Link href="/projects" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Projects</Link>
          <Link href="/contact" style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}>Contact</Link>
        </nav>

        <main style={{ padding: "2rem", maxWidth: "960px", margin: "0 auto", flex: 1, width: "100%" }}>
          {children}
        </main>
        
        {/* 3. Add a <footer> (Task 3) */}
        <footer style={{ backgroundColor: "#f4f4f4", padding: "1rem", textAlign: "center", fontSize: "0.9rem", borderTop: "1px solid #ddd" }}>
          <p>&copy; {new Date().getFullYear()} Sunisa's Portfolio. All rights reserved.</p>
        </footer>

      </body>
    </html>
  );
}