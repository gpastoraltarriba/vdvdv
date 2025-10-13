import { useEffect, useState } from "react";
import { auth, provider } from "../lib/firebase";
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from "firebase/auth";

export default function LoginFirebase() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string>("");

  useEffect(() => {
    return onAuthStateChanged(auth, setUser);
  }, []);

  const login = async () => {
    setErr("");
    setLoading(true);
    try {
      await signInWithPopup(auth, provider);
    } catch (e: any) {
      // Si el popup está bloqueado o se cierra, probamos con redirect
      if (
        e?.code === "auth/popup-blocked" ||
        e?.code === "auth/popup-closed-by-user"
      ) {
        await signInWithRedirect(auth, provider);
      } else {
        setErr(e?.message ?? "Error al iniciar sesión");
      }
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    return (
      <div style={{ padding: 24 }}>
        <h2>Hola, {user.displayName || user.email}</h2>
        <button onClick={() => signOut(auth)}>Cerrar sesión</button>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <button onClick={login} disabled={loading}>
        {loading ? "Abriendo Google..." : "Entrar con Google"}
      </button>
      {err && <p style={{ color: "crimson" }}>{err}</p>}
    </div>
  );
}
