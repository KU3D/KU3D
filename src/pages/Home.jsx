import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Float, Html } from "@react-three/drei";

function Model() {
  return (
    <mesh>
      <icosahedronGeometry args={[1.5, 0]} />
      <meshStandardMaterial
  color="#00e5ff"
  roughness={0.3}
  metalness={0.8}
/>
    </mesh>
  );
}

export default function Home() {
  return (
    <section
      id="home"
      style={{
        height: "100vh",
        width: "100%",
        position: "relative",
        overflow: "hidden",
        backgroundImage: "url('/images/background.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundBlendMode: "multiply",
backgroundColor: "rgba(0,0,0,0.6)",
      }}
    >
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 1, 6], fov: 60 }}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <Suspense
          fallback={
            <Html>
              <h2 style={{ color: "white" }}>Loading 3D Scene...</h2>
            </Html>
          }
        >
          <Float speed={2} rotationIntensity={1.5}>
            <Model />
          </Float>
          <Environment preset="city" />
        </Suspense>
        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={1.5} />
      </Canvas>

      {/* Overlay Text */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          color: "white",
          fontFamily: "Poppins, sans-serif",
          zIndex: 2,
        }}
      >
        <h1
  style={{
    fontSize: "4.5rem",
    letterSpacing: "6px",
    textShadow: "0 0 25px #00e5ff",
  }}
>
  KU3D
</h1>
        <p
  style={{
    fontSize: "1.4rem",
    color: "#e0f2ff",
    maxWidth: "700px",
    margin: "1rem auto",
    lineHeight: "1.6",
  }}
>
  From pixels to print, from 3D to life.
  <br />
  Crafting premium 3D models for creators and makers.
</p>
        <a
          href="#portfolio"
          style={{
            display: "inline-block",
            marginTop: "2rem",
            padding: "0.8rem 2rem",
           background: "linear-gradient(135deg, #00e5ff, #0077ff)",
color: "#000",
boxShadow: "0 0 20px rgba(0,229,255,0.6)",
            borderRadius: "30px",
            textDecoration: "none",
            fontWeight: "bold",
            transition: "all 0.3s",
          }}
          onMouseOver={(e) => (e.target.style.background = "#00b3ff")}
          onMouseOut={(e) => (e.target.style.background = "#00e5ff")}
        >
          View Portfolio
        </a>
      </div>
    </section>
  );
}
