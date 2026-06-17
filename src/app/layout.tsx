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
        
        {/* Navigation Bar */}
        <nav style={{ 
          padding: "1rem 2rem", 
          backgroundColor: "#1f2937", 
          color: "white", 
          display: "flex", 
          gap: "2rem", 
          justifyContent: "center",
          alignItems: "center"
        }}>
          <Link href="/" style={{ color: "white", textDecoration: "none", fontWeight: "600" }}>Home</Link>
          <Link href="/about" style={{ color: "#d1d5db", textDecoration: "none", fontWeight: "600" }}>About</Link>
          <Link href="/projects" style={{ color: "#d1d5db", textDecoration: "none", fontWeight: "600" }}>Projects</Link>
          <Link href="/contact" style={{ color: "#d1d5db", textDecoration: "none", fontWeight: "600" }}>Contact</Link>
        </nav>
        
        {/* Page Content */}
        <main style={{ padding: "2rem", maxWidth: "960px", margin: "0 auto", flex: 1, width: "100%", boxSizing: "border-box" }}>
          {children}
        </main>
        
        {/* Footer */}
        <footer style={{ padding: "1.5rem", backgroundColor: "#f3f4f6", textAlign: "center", borderTop: "1px solid #e5e7eb" }}>
          <p style={{ margin: 0, color: "#4b5563" }}>© {new Date().getFullYear()} Plkrrl. All rights reserved.</p>
        </footer>
        
      </body>
    </html>
  );
}
