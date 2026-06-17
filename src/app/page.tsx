import React from "react";

export default function HomePage() {
  return (
    <div style={{ textAlign: "center", padding: "4rem 0" }}>
      
      {/* Hero section displaying corrected name spelling */}
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem", color: "#111827" }}>Hi, I am Plkrrl</h1>
      <h2 style={{ color: "#4b5563", fontWeight: "normal", marginBottom: "2rem" }}>Full Stack Web Developer</h2>
      
      {/* Introduction paragraph */}
      <p style={{ maxWidth: "600px", margin: "0 auto", lineHeight: "1.6", color: "#374151", fontSize: "1.125rem" }}>
        Welcome to my personal portfolio! I am passionate about building fast, responsive, and modern web applications using tools like Next.js, React, and TypeScript.
      </p>
      
    </div>
  );
}
