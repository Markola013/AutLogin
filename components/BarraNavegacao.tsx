"use client";

import { useAuth } from "../context/AuthContext";

export default function BarraNavegacao() {
  const { usuario, estaLogado } = useAuth();

  return (
    <div
      style={{
        marginBottom: "20px",
        padding: "16px",
        borderRadius: "16px",
        background: "#f8fafc",
        border: "1px solid #e2e8f0",
        textAlign: "center",
      }}
    >
      <p style={{ fontSize: "0.95rem", color: "#64748b", marginBottom: "6px" }}>
        Usuário atual
      </p>
      <h2 style={{ fontSize: "1.2rem", fontWeight: 600 }}>
        {estaLogado ? usuario : "Visitante"}
      </h2>
    </div>
  );
}