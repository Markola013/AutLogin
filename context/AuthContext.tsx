"use client";

import { createContext, useContext, useState } from "react";

type AuthContextType = {
  usuario: string | null;
  estaLogado: boolean;
  login: (nome: string) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [usuario, setUsuario] = useState<string | null>(null);

  const login = (nome: string) => {
    if (nome.trim() !== "") {
      setUsuario(nome);
    }
  };

  const logout = () => {
    setUsuario(null);
  };

  const estaLogado = usuario !== null;

  return (
    <AuthContext.Provider value={{ usuario, estaLogado, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser usado dentro do Provider");
  return context;
}