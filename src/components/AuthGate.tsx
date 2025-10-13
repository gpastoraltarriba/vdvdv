// src/components/AuthGate.tsx
import { useEffect, useState, type ReactNode } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../lib/firebase";
import LoginFirebase from "./LoginFirebase";

type Props = { children: ReactNode };

export default function AuthGate({ children }: Props) {
  const [status, setStatus] = useState<"checking" | "in" | "out">("checking");

  useEffect(() => {
    // La función que devuelve onAuthStateChanged ya actúa como "unsub"
    return onAuthStateChanged(auth, (user) => {
      setStatus(user ? "in" : "out");
    });
  }, []);

  if (status === "checking") {
    return <div style={{ padding: 24 }}>Cargando…</div>;
  }

  return status === "in" ? <>{children}</> : <LoginFirebase />;
}
