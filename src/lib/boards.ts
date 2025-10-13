// src/lib/boards.ts
import {
    addDoc,
    collection,
    doc,
    onSnapshot,
    orderBy,
    query,
    serverTimestamp,
    where,
    writeBatch,
  } from "firebase/firestore";
  import { db } from "./firebase";
  
  export type Board = {
    id: string;
    name: string;
    ownerId: string;
    createdAt?: any;
  };
  
  export function listenBoardsByOwner(ownerId: string, cb: (boards: Board[]) => void) {
    const q = query(
      collection(db, "boards"),
      where("ownerId", "==", ownerId),
      orderBy("createdAt", "desc")
    );
    return onSnapshot(q, (snap) => {
      const rows: Board[] = snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }));
      cb(rows);
    });
  }
  
  /** Crea un tablero y automáticamente las 3 listas por defecto */
  export async function createBoardWithDefaultLists(ownerId: string, boardName: string) {
    const boardsCol = collection(db, "boards");
  
    // 1) crea el board
    const boardRef = await addDoc(boardsCol, {
      name: boardName,
      ownerId,
      createdAt: serverTimestamp(),
    });
  
    // 2) crea listas en batch
    const batch = writeBatch(db);
    const listsCol = collection(db, "lists");
    const defaults = ["Por hacer", "En curso", "Hecho"];
  
    defaults.forEach((name, idx) => {
      const listRef = doc(listsCol);
      batch.set(listRef, {
        id: listRef.id,
        boardId: boardRef.id,
        name,
        order: idx,
        createdAt: serverTimestamp(),
      });
    });
  
    await batch.commit();
    return boardRef.id;
  }
  