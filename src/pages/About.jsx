import React from "react";

export default function About() {
  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        background: "radial-gradient(circle at top, #12002b, #000)",
        color: "white",
        padding: "6rem 2rem",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3rem", color: "#00e5ff" }}>About KU3D</h1>

      <p style={{ maxWidth: "800px", margin: "2rem auto", opacity: 0.85, lineHeight: 1.8 }}>
        At KU3D, we transform imagination into tangible reality — from pixels to
        prints, from 3D to life.
      </p>

      {/* IMAGE GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
          maxWidth: "1100px",
          margin: "4rem auto 0",
        }}
      >
        {[
          { img: "/images/about1.jpg", title: "3D Modeling" },
          { img: "/images/about2.jpg", title: "3D Design" },
          { img: "/images/about3.jpg", title: "3D Printing" },
        ].map((item, i) => (
          <div
            key={i}
            style={{
              background: "#050014",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 0 40px rgba(0,229,255,0.15)",
            }}
          >
            <img
              src={item.img}
              alt={item.title}
              style={{
                width: "100%",
                height: "260px",
                objectFit: "cover",
                display: "block",
              }}
            />
            <h3
              style={{
                padding: "1.2rem",
                color: "#00e5ff",
                fontWeight: "600",
                margin: 0,
              }}
            >
              {item.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
}
