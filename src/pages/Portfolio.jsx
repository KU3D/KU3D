import React, { useEffect, useState } from "react";

export default function Portfolio() {
  const projects = [
    {
      img: "/images/portfolio/helmet.jpg",
      title: "3D Helmet",
      tag: "Printable",
      price: "€12",
      description: "High-quality printable helmet model with clean topology.",
      details: ["Format: STL + OBJ", "Print-ready", "High detail mesh", "Personal license"],
    },
    {
      img: "/images/portfolio/car.jpg",
      title: "3D Car Concept",
      tag: "Game Ready",
      price: "€15",
      description: "Optimized car model for engines and renders.",
      details: ["Format: FBX + OBJ", "UV unwrapped", "Game-ready", "Personal license"],
    },
    {
      img: "/images/portfolio/scifi.jpg",
      title: "Sci-Fi Prop Pack",
      tag: "Assets",
      price: "€9",
      description: "Hard-surface sci-fi props for games and scenes.",
      details: ["FBX + OBJ", "Multiple props", "UVs: Yes", "Personal license"],
    },
    {
      img: "/images/portfolio/mechanical.jpg",
      title: "Mechanical Part Set",
      tag: "Industrial",
      price: "€11",
      description: "Precision mechanical parts for visualization & printing.",
      details: ["STL + STEP", "High precision", "Prototype-ready", "Personal license"],
    },
  ];

  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="portfolio"
      style={{
        minHeight: "100vh",
        padding: "120px 40px",
        background: "radial-gradient(circle at top, #12002b, #000)",
        color: "white",
      }}
    >
      <h2 style={{ textAlign: "center", fontSize: "3rem", color: "#00e5ff", marginBottom: "0.5rem" }}>
        Portfolio
      </h2>

      <p style={{ textAlign: "center", opacity: 0.8, marginBottom: "2rem" }}>
        Ready-made models you can buy instantly.
      </p>

      {/* small CTA to custom request */}
      <div style={{ textAlign: "center", marginBottom: "2.5rem", opacity: 0.85 }}>
        Want something custom?{" "}
        <a href="#contact" style={{ color: "#00e5ff", textDecoration: "none", fontWeight: 800 }}>
          Send a Custom Print Request →
        </a>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2.5rem",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {projects.map((p, i) => (
          <div
            key={i}
            onClick={() => setSelected(p)}
            style={{
              background: "linear-gradient(145deg, #0a0020, #050014)",
              borderRadius: "22px",
              overflow: "hidden",
              boxShadow: "0 0 40px rgba(0,229,255,0.12)",
              transition: "transform 0.25s ease, box-shadow 0.25s ease",
              cursor: "pointer",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-6px)";
              e.currentTarget.style.boxShadow = "0 0 60px rgba(0,229,255,0.25)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 0 40px rgba(0,229,255,0.12)";
            }}
          >
            <img
              src={p.img}
              alt={p.title}
              style={{ width: "100%", height: "220px", objectFit: "cover", display: "block" }}
            />

            <div style={{ padding: "1.4rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                <h3 style={{ margin: 0 }}>{p.title}</h3>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.75rem",
                    padding: "4px 10px",
                    borderRadius: "20px",
                    background: "rgba(0,229,255,0.15)",
                    color: "#00e5ff",
                    height: "fit-content",
                    whiteSpace: "nowrap",
                  }}
                >
                  {p.tag}
                </span>
              </div>

              <p style={{ opacity: 0.8, marginTop: "0.9rem" }}>{p.description}</p>

              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "1.2rem" }}>
                <strong style={{ color: "#00e5ff", fontSize: "1.1rem" }}>{p.price}</strong>

                <button
                  style={{
                    background: "linear-gradient(135deg, #00e5ff, #0077ff)",
                    border: "none",
                    padding: "8px 18px",
                    borderRadius: "20px",
                    fontWeight: "bold",
                    cursor: "pointer",
                    color: "#001018",
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected(p);
                  }}
                >
                  Buy
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.65)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1.5rem",
            zIndex: 2000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "min(980px, 100%)",
              background: "rgba(10, 0, 30, 0.95)",
              border: "1px solid rgba(255,255,255,0.10)",
              borderRadius: "22px",
              overflow: "hidden",
              boxShadow: "0 0 80px rgba(0,229,255,0.18)",
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr" }}>
              <div style={{ background: "#000" }}>
                <img
                  src={selected.img}
                  alt={selected.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>

              <div style={{ padding: "1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                  <div>
                    <h2 style={{ margin: 0, color: "#00e5ff" }}>{selected.title}</h2>
                    <p style={{ marginTop: "0.6rem", opacity: 0.85 }}>{selected.description}</p>
                  </div>

                  <button
                    onClick={() => setSelected(null)}
                    style={{
                      background: "transparent",
                      border: "1px solid rgba(255,255,255,0.18)",
                      color: "white",
                      borderRadius: "12px",
                      width: "40px",
                      height: "40px",
                      cursor: "pointer",
                      fontSize: "18px",
                    }}
                    aria-label="Close"
                    title="Close"
                  >
                    ✕
                  </button>
                </div>

                <div style={{ display: "flex", gap: "10px", marginTop: "1rem", alignItems: "center" }}>
                  <span
                    style={{
                      display: "inline-block",
                      fontSize: "0.8rem",
                      padding: "5px 12px",
                      borderRadius: "999px",
                      background: "rgba(0,229,255,0.15)",
                      color: "#00e5ff",
                      border: "1px solid rgba(0,229,255,0.25)",
                    }}
                  >
                    {selected.tag}
                  </span>

                  <strong style={{ color: "#00e5ff", fontSize: "1.2rem" }}>{selected.price}</strong>
                </div>

                <div style={{ marginTop: "1.2rem" }}>
                  <h4 style={{ margin: "0 0 0.6rem 0" }}>Includes</h4>
                  <ul style={{ margin: 0, paddingLeft: "1.1rem", opacity: 0.9, lineHeight: 1.7 }}>
                    {selected.details.map((d, idx) => (
                      <li key={idx}>{d}</li>
                    ))}
                  </ul>
                </div>

                <button
                  style={{
                    marginTop: "1.6rem",
                    width: "100%",
                    padding: "0.9rem 1rem",
                    borderRadius: "16px",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 800,
                    background: "linear-gradient(135deg, #00e5ff, #0077ff)",
                    color: "#001018",
                    boxShadow: "0 0 20px rgba(0,229,255,0.35)",
                  }}
                  onClick={() => alert("Checkout coming soon. Stripe will be connected later.")}
                >
                  Buy
                </button>

                <p style={{ marginTop: "0.9rem", opacity: 0.6, fontSize: "0.9rem" }}>
                  Tip: Press <b>Esc</b> to close.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
