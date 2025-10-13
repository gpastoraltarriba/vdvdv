// src/components/Header.tsx
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../lib/firebase";

export default function Header() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    // Mantén el email del usuario en el header
    return onAuthStateChanged(auth, (u) => setEmail(u?.email ?? null));
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);   // <-- cierre REAL de sesión
      // No hace falta navegar: AuthGate detecta "out" y muestra LoginFirebase
      // Si quieres forzar a home: window.history.pushState({}, "", "/");
    } catch (e) {
      console.error("Error al cerrar sesión:", e);
    }
  };

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "#113A67",
      color: "white",
      padding: "12px 16px",
      borderRadius: 4
    }}>
      <strong>Kanban & Timesheets Lite</strong>
      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <span>{email ?? "Invitado"}</span>
        <button onClick={handleLogout} style={{ background: "#e5533d", color: "white", border: 0, padding: "8px 12px", borderRadius: 6 }}>
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}
