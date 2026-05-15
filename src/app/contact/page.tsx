"use client";

import { useState } from "react";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div>
        <h1>Thank You!</h1>
        <p>Your message has been received. I will get back to you soon.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Contact</h1>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: "500px" }}>
        <input
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ padding: "0.75rem", border: "1px solid #e2e8f0", borderRadius: "0.25rem" }}
        />
        <input
          type="email"
          placeholder="Your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: "0.75rem", border: "1px solid #e2e8f0", borderRadius: "0.25rem" }}
        />
        <textarea
          placeholder="Your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          style={{ padding: "0.75rem", border: "1px solid #e2e8f0", borderRadius: "0.25rem" }}
        />
        <button
          type="submit"
          style={{ padding: "0.75rem", backgroundColor: "#1a1a2e", color: "white", border: "none", borderRadius: "0.25rem", cursor: "pointer" }}
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
