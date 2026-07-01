"use client";

// 1. Import useState from React (Task 1)
import { useState } from "react";

export default function ContactPage() {
  // 2. Manage form state with useState (Task 2)
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 3. Handle form submission (Task 3)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // ป้องกันไม่ให้หน้าเว็บรีเฟรชตอนกดส่ง
    
    // ตรวจสอบเบื้องต้นว่ากรอกข้อมูลครบไหม
    if (name && email && message) {
      setIsSubmitted(true);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h1>Contact</h1>
      
      {/* 4. Success message after submission (Task 4) */}
      {isSubmitted ? (
        <div style={{ color: "green", marginBottom: "20px", fontWeight: "bold" }}>
          Thank you! Your message has been sent successfully.
        </div>
      ) : null}

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {/* 5. Add name, email, and message fields (Task 5) */}
        <div>
          <label htmlFor="name" style={{ display: "block", marginBottom: "5px" }}>Name:</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div>
          <label htmlFor="email" style={{ display: "block", marginBottom: "5px" }}>Email:</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div>
          <label htmlFor="message" style={{ display: "block", marginBottom: "5px" }}>Message:</label>
          <textarea
            id="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            rows={4}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button type="submit" style={{ padding: "10px", cursor: "pointer", backgroundColor: "#89005e", color: "white", border: "none", borderRadius: "5px" }}>
          Submit
        </button>
      </form>
    </div>
  );
}