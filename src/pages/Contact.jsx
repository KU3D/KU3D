import React from "react";

export default function Contact() {
  return (
    <section
      id="contact"
      style={{
        minHeight: "100vh",
        padding: "120px 40px",
        background: "radial-gradient(circle at top, #12002b, #000)",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: "3rem", color: "#00e5ff" }}>Contact KU3D</h2>

      <p style={{ maxWidth: "700px", margin: "1.5rem auto", opacity: 0.85 }}>
        Have questions, collaborations, or business inquiries?  
        Reach out and we’ll get back to you.
      </p>

      <form
        style={{
          maxWidth: "600px",
          margin: "2.5rem auto 0",
          display: "grid",
          gap: "1rem",
        }}
        onSubmit={(e) => {
          e.preventDefault();
          alert("Contact form will be connected when the site is published.");
        }}
      >
        <input placeholder="Your name" style={inputStyle} />
        <input placeholder="Your email" style={inputStyle} />
        <textarea placeholder="Your message" rows={5} style={inputStyle} />

        <button
          style={{
            marginTop: "0.5rem",
            padding: "1rem",
            borderRadius: "16px",
            border: "none",
            cursor: "pointer",
            fontWeight: 800,
            background: "linear-gradient(135deg, #00e5ff, #0077ff)",
            color: "#001018",
          }}
        >
          Send Message
        </button>
      </form>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "0.9rem",
  borderRadius: "14px",
  border: "1px solid rgba(255,255,255,0.15)",
  background: "rgba(0,0,0,0.3)",
  color: "white",
};
