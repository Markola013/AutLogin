"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function LoginArea() {
  const { estaLogado, login, logout } = useAuth();
  const [nome, setNome] = useState("");

  const handleLogin = () => {
    if (!nome.trim()) return;
    login(nome);
    setNome("");
  };

  return (
    <div
      style={{
        padding: "24px",
        borderRadius: "18px",
        background: "#ffffff",
        border: "1px solid #e2e8f0",
      }}
    >
      {!estaLogado ? (
        <>
          <h3
            style={{
              marginBottom: "8px",
              fontSize: "1.15rem",
              textAlign: "center",
            }}
          >
            Entrar
          </h3>

          <p
            style={{
              marginBottom: "18px",
              color: "#64748b",
              fontSize: "0.95rem",
              textAlign: "center",
            }}
          >
            Digite seu nome para acessar.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <input
              type="text"
              placeholder="Digite seu nome"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />

            <button onClick={handleLogin}>Entrar</button>
          </div>
        </>
      ) : (
        <div style={{ textAlign: "center" }}>
          <h3 style={{ marginBottom: "8px", fontSize: "1.15rem" }}>
            Login realizado
          </h3>
          <p style={{ marginBottom: "18px", color: "#64748b" }}>
            Você está autenticado no sistema.
          </p>
          <button onClick={logout}>Sair</button>
        </div>
      )}
    </div>
  );
}