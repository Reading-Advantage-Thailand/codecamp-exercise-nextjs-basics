// TODO: Import Link from next/link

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
        {/* TODO: Add a <nav> with Links to: /, /about, /projects, /contact */}
        <nav>
          <p>TODO: Add navigation links here</p>
        </nav>
        <main style={{ padding: "2rem", maxWidth: "960px", margin: "0 auto" }}>
          {children}
        </main>
        {/* TODO: Add a <footer> */}
      </body>
    </html>
  );
}
