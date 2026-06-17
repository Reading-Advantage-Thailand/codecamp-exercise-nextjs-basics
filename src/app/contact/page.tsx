"use client";

import { useState, FormEvent } from "react";

export default function ContactPage() {
  // Manage form state with useState
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Handle form submission
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    
    setIsSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div style={{ maxWidth: "500px" }}>
      <h1 style={{ marginBottom: "1.5rem" }}>Contact</h1>
      
      {/* Success message after submission */}
      {isSubmitted ? (
        <div style={{ padding: "1.5rem", backgroundColor: "#d1fae5", color: "#065f46", borderRadius: "0.5rem", border: "1px solid #10b981" }}>
          <h2 style={{ margin: "0 0 0.5rem 0", fontSize: "1.25rem" }}>Success!</h2>
          <p style={{ margin: 0 }}>Thank you for your message. I will get back to you soon.</p>
          <button 
            onClick={() => setIsSubmitted(false)}
            style={{ marginTop: "1rem", padding: "0.5rem 1rem", backgroundColor: "#059669", color: "white", border: "none", borderRadius: "0.25rem", cursor: "pointer", fontWeight: "600" }}
          >
            Send Another Message
          </button>
        </div>
      ) : (
        /* Contact form */
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="name" style={{ fontWeight: "600", color: "#374151" }}>Name</label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={{ padding: "0.75rem", borderRadius: "0.25rem", border: "1px solid #d1d5db", outline: "none" }}
            />
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="email" style={{ fontWeight: "600", color: "#374151" }}>Email</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{ padding: "0.75rem", borderRadius: "0.25rem", border: "1px solid #d1d5db", outline: "none" }}
            />
          </div>
          
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <label htmlFor="message" style={{ fontWeight: "600", color: "#374151" }}>Message</label>
            <textarea
              id="message"
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{ padding: "0.75rem", borderRadius: "0.25rem", border: "1px solid #d1d5db", outline: "none", resize: "vertical" }}
            />
          </div>
          
          <button 
            type="submit"
            style={{ padding: "0.75rem", backgroundColor: "#2563eb", color: "white", border: "none", borderRadius: "0.25rem", fontWeight: "600", cursor: "pointer", marginTop: "0.5rem" }}
          >
            Submit Message
          </button>
        </form>
      )}
    </div>
  );
}
