import React, { useEffect, useRef, useState } from "react";

export default function Custom() {
  const TALLY_URL =
    "https://tally.so/embed/XxrAZe?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1";

  const sectionRef = useRef(null);
  const iframeRef = useRef(null);

  const [open, setOpen] = useState(false);

  // Load Tally script once
  useEffect(() => {
    const scriptSrc = "https://tally.so/widgets/embed.js";
    if (document.querySelector(`script[src="${scriptSrc}"]`)) return;

    const s = document.createElement("script");
    s.src = scriptSrc;
    s.async = true;
    document.body.appendChild(s);
  }, []);

  const openForm = () => {
    setOpen(true);
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth" });
      if (iframeRef.current && iframeRef.current.src === "about:blank") {
        iframeRef.current.src = TALLY_URL;
      }
    }, 120);
  };

  return (
    <section id="custom" style={styles.section}>
      <div style={styles.container}>
        {/* HEADER */}
        <div style={styles.header}>
          <span style={styles.kicker}>Custom 3D Printing</span>
          <h2 style={styles.title}>Request a Custom Print</h2>
          <p style={styles.subtitle}>
            Upload your reference images and describe what you want.  
            KU3D will review your request and contact you with the next steps.
          </p>

          <button style={styles.primaryBtn} onClick={openForm}>
            Start Custom Request
          </button>
        </div>

        {/* FORM */}
        {open && (
          <div ref={sectionRef} style={styles.formWrap}>
            <div style={styles.frame}>
              <div style={styles.frameHeader}>
                Secure upload • Custom Request Form
              </div>

              <iframe
                ref={iframeRef}
                src="about:blank"
                title="KU3D Custom Request"
                style={styles.iframe}
                loading="lazy"
              />
            </div>

            <div style={styles.note}>
              Tip: Upload multiple images (front / side / back) for best results.
            </div>

            <div style={{ textAlign: "right" }}>
              <button
                style={styles.secondaryBtn}
                onClick={() => setOpen(false)}
              >
                Hide Form
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

/* ================= STYLES ================= */

const styles = {
  section: {
    minHeight: "100vh",
    padding: "120px 20px",
    background:
      "radial-gradient(circle at top, rgba(0,229,255,0.12), transparent 60%), #050010",
    color: "#fff",
  },
  container: {
    maxWidth: 1100,
    margin: "0 auto",
  },

  header: {
    textAlign: "center",
    marginBottom: 40,
  },
  kicker: {
    color: "#00e5ff",
    letterSpacing: 2,
    fontSize: 12,
    textTransform: "uppercase",
  },
  title: {
    fontSize: "3rem",
    margin: "10px 0",
    fontFamily: "Poppins, sans-serif",
  },
  subtitle: {
    opacity: 0.85,
    maxWidth: 720,
    margin: "0 auto 24px",
    lineHeight: 1.6,
  },

  primaryBtn: {
    padding: "14px 28px",
    borderRadius: 999,
    background: "#00e5ff",
    color: "#000",
    fontWeight: 700,
    border: "none",
    cursor: "pointer",
    boxShadow: "0 0 18px rgba(0,229,255,0.35)",
  },

  formWrap: {
    marginTop: 10,
  },

  frame: {
    borderRadius: 22,
    border: "1px solid rgba(0,229,255,0.25)",
    overflow: "hidden",
    background: "rgba(0,0,0,0.35)",
    boxShadow: "0 0 50px rgba(0,229,255,0.15)",
  },
  frameHeader: {
    padding: "12px 16px",
    borderBottom: "1px solid rgba(255,255,255,0.1)",
    fontSize: 13,
    opacity: 0.75,
  },
  iframe: {
    width: "100%",
    height: 900,
    border: "none",
    display: "block",
  },

  note: {
    marginTop: 10,
    fontSize: 13,
    opacity: 0.7,
    textAlign: "center",
  },

  secondaryBtn: {
    marginTop: 12,
    padding: "10px 18px",
    borderRadius: 999,
    background: "transparent",
    color: "#fff",
    border: "1px solid rgba(255,255,255,0.18)",
    cursor: "pointer",
  },
};
