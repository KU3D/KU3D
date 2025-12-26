import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["home", "portfolio", "custom", "about", "contact"];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        background: "rgba(10, 0, 30, 0.85)",
        backdropFilter: "blur(12px)",
        padding: "1rem 1.2rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 1000,
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      {/* LOGO */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <img
          src="/logo.png"
          alt="KU3D Logo"
          style={{
            height: "36px",
            width: "auto",
            objectFit: "contain",
            filter: "drop-shadow(0 0 6px rgba(0,229,255,0.6))",
          }}
        />
        <span
          style={{
            color: "#00e5ff",
            fontSize: "1.6rem",
            fontWeight: "600",
            letterSpacing: "2px",
          }}
        >
          KU3D
        </span>
      </div>

      {/* DESKTOP LINKS */}
      <div className="ku3d-desktop-nav" style={{ display: "flex", gap: "1.6rem" }}>
        {links.map((section) => (
          <a
            key={section}
            href={`#${section}`}
            style={linkStyle}
            onMouseOver={(e) => (e.target.style.color = "#00e5ff")}
            onMouseOut={(e) => (e.target.style.color = "#ffffff")}
          >
            {section}
          </a>
        ))}
      </div>

      {/* MOBILE BUTTON */}
      <button
        className="ku3d-mobile-btn"
        onClick={() => setOpen((v) => !v)}
        style={{
          display: "none",
          border: "1px solid rgba(255,255,255,0.18)",
          background: "rgba(0,0,0,0.25)",
          color: "white",
          borderRadius: "12px",
          padding: "10px 12px",
          cursor: "pointer",
        }}
        aria-label="Menu"
        title="Menu"
      >
        ☰
      </button>

      {/* MOBILE DROPDOWN */}
      {open && (
        <div
          className="ku3d-mobile-menu"
          style={{
            position: "absolute",
            right: "1.2rem",
            top: "70px",
            background: "rgba(10, 0, 30, 0.95)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 0 30px rgba(0,229,255,0.15)",
            minWidth: "190px",
          }}
        >
          {links.map((section) => (
            <a
              key={section}
              href={`#${section}`}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: "12px 14px",
                color: "white",
                textDecoration: "none",
                textTransform: "capitalize",
                borderBottom: "1px solid rgba(255,255,255,0.08)",
              }}
              onMouseOver={(e) => (e.target.style.color = "#00e5ff")}
              onMouseOut={(e) => (e.target.style.color = "#ffffff")}
            >
              {section}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

const linkStyle = {
  color: "#ffffff",
  textDecoration: "none",
  textTransform: "capitalize",
  fontSize: "1rem",
  transition: "color 0.3s",
};
