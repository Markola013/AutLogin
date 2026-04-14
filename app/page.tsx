"use client";

import BarraNavegacao from "../components/BarraNavegacao";
import LoginArea from "../components/LoginArea";

export default function Home() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        background: "#f8fafc",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "24px",
          padding: "32px",
          boxShadow: "0 10px 30px rgba(15, 23, 42, 0.08)",
        }}
      >
        <div style={{ marginBottom: "24px", textAlign: "center" }}>
          <h1 style={{ fontSize: "1.9rem", marginBottom: "8px" }}>
            Simulador de Login
          </h1>
          <p style={{ color: "#64748b", fontSize: "0.95rem" }}>
            Exemplo usando Context API
          </p>
        </div>

        <BarraNavegacao />
        <LoginArea />
      </section>
    </main>
  );
}