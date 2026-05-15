import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Me | My Portfolio",
  description: "Learn more about my background and skills",
};

export default function AboutPage() {
  return (
    <div>
      <h1>About Me</h1>
      <p style={{ marginBottom: "2rem" }}>
        I am a codecamp intern passionate about building modern web applications.
        I enjoy learning new technologies and solving problems with clean, accessible code.
      </p>
      <h2>Skills</h2>
      <ul style={{ listStyle: "none", display: "flex", flexWrap: "wrap", gap: "0.5rem", padding: 0 }}>
        {["HTML & CSS", "JavaScript", "TypeScript", "React", "Next.js", "Git", "Vitest", "tRPC"].map((skill) => (
          <li key={skill} style={{ backgroundColor: "#e2e8f0", padding: "0.5rem 1rem", borderRadius: "9999px" }}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
