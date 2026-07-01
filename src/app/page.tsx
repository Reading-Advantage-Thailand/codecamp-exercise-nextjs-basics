// This is a Server Component (default in Next.js App Router)

export default function HomePage() {
  return (
    <div style={{ padding: "40px 20px", textAlign: "center" }}>
      {/* 1. Create a hero section with your name and tagline (Task 1) */}
      <header style={{ marginBottom: "40px", padding: "60px 20px", backgroundColor: "#f0f7ff", borderRadius: "12px" }}>
        <h1 style={{ fontSize: "2.5rem", color: "#89005e", margin: "0 0 10px 0" }}>
          Welcome to My World!
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#444", fontStyle: "italic", margin: 0 }}>
          "Crafting clean code and building interactive web experiences."
        </p>
      </header>

      {/* 2. Add a brief introduction (Task 2) */}
      <section style={{ maxWidth: "600px", margin: "0 auto", lineHeight: "1.6" }}>
        <h2>Hi, I'm a Web Developer</h2>
        <h3>Sunisa Kluithong</h3>
        <p style={{ color: "#666" }}>
          Welcome to my digital portfolio built with Next.js. Here, you can explore my latest projects, 
          learn more about my technical background, or get in touch with me through the contact form. 
          Feel free to look around!
        </p>
      </section>
    </div>
  );
}