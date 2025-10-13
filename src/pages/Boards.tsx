// src/pages/Boards.tsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../lib/firebase";

// 👇 funciones y type en imports separados
import { createBoardWithDefaultLists, listenBoardsByOwner } from "../lib/boards";
import type { Board } from "../lib/boards";
export default function Boards() {
  const navigate = useNavigate();

  const [uid, setUid] = useState<string | null>(null);
  const [boards, setBoards] = useState<Board[]>([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  // Espera a que tengamos el usuario listo
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => {
      setUid(u?.uid ?? null);
    });
    return () => unsub();
  }, []);

  // Suscripción en vivo a los tableros del usuario
  useEffect(() => {
    if (!uid) return;
    const unsub = listenBoardsByOwner(uid, setBoards);
    return () => unsub();
  }, [uid]);

  const createBoard = async () => {
    if (!uid || !name.trim()) return;
    setErr("");
    setLoading(true);
    try {
      const boardId = await createBoardWithDefaultLists(uid, name.trim());
      setName("");
      navigate(`/board/${boardId}`);
    } catch (e: any) {
      setErr(e?.message ?? "Error creando el tablero");
    } finally {
      setLoading(false);
    }
  };

  if (!uid) {
    return <div style={{ padding: 24 }}>Cargando usuario…</div>;
  }

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h1>Tableros del Equipo</h1>

      <div style={{ margin: "16px 0", border: "1px solid #eee", padding: 16, borderRadius: 8 }}>
        <h3>Crear un Tablero Nuevo</h3>
        <div style={{ display: "flex", gap: 8 }}>
          <input
            placeholder="Nombre del nuevo tablero"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ flex: 1 }}
          />
          <button onClick={createBoard} disabled={!name.trim() || loading}>
            {loading ? "Creando…" : "Crear"}
          </button>
        </div>
        {err && <p style={{ color: "crimson" }}>{err}</p>}
      </div>

      <h3>Mis Tableros</h3>
      {boards.length === 0 && <p>Aún no tienes tableros. ¡Crea el primero!</p>}

      <div style={{ display: "grid", gap: 8 }}>
        {boards.map((b) => (
          <button
            key={b.id}
            onClick={() => navigate(`/board/${b.id}`)}
            style={{ textAlign: "left", padding: 12 }}
          >
            {b.name} <small style={{ opacity: 0.6 }}>({b.id})</small>
          </button>
        ))}
      </div>
    </div>
  );
}
