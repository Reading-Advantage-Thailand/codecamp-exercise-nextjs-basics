import React from "react";

// Export metadata for this page
export const metadata = {
  title: "About Me | My Portfolio",
  description: "Learn more about my background and skills.",
};

export default function AboutPage() {
  // Skills list data
  const skills = [
    "Next.js (App Router)", 
    "React", 
    "TypeScript", 
    "JavaScript", 
    "HTML5", 
    "CSS3", 
    "Git & GitHub"
  ];

  return (
    <div>
      <h1 style={{ marginBottom: "1.5rem" }}>About Me</h1>
      
      {/* Background information */}
      <div style={{ lineHeight: "1.6", color: "#374151", marginBottom: "2.5rem" }}>
        <p>
          I am a dedicated software developer on a journey to master modern web development. 
          With a strong foundation in frontend technologies, I enjoy transforming complex problems 
          into clean, efficient, and user-friendly interfaces.
        </p>
      </div>

      {/* Skills list rendering */}
      <h2 style={{ marginBottom: "1rem" }}>My Skills</h2>
      <ul style={{ display: "flex", flexWrap: "wrap", gap: "1rem", listStyle: "none", padding: 0 }}>
        {skills.map((skill) => (
          <li key={skill} style={{ padding: "0.5rem 1rem", backgroundColor: "#e5e7eb", borderRadius: "9999px", fontWeight: "500", color: "#1f2937" }}>
            {skill}
          </li>
        ))}
      </ul>
    </div>
  );
}
