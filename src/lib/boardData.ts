import {
    addDoc, collection, onSnapshot, orderBy, query, serverTimestamp, where,
  } from "firebase/firestore";
  import { db } from "../lib/firebase";
  
  export type List = { id: string; boardId: string; name: string; order: number };
  export type Card = { id: string; boardId: string; listId: string; title: string; order: number };
  
  export function listenLists(boardId: string, cb: (lists: List[]) => void) {
    const q = query(collection(db, "lists"), where("boardId", "==", boardId), orderBy("order", "asc"));
    return onSnapshot(q, (snap) => cb(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }))));
  }
  
  export function listenCards(boardId: string, cb: (cards: Card[]) => void) {
    const q = query(collection(db, "cards"), where("boardId", "==", boardId), orderBy("order", "asc"));
    return onSnapshot(q, (snap) => cb(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }))));
  }
  
  export async function createCard(boardId: string, listId: string, title: string) {
    await addDoc(collection(db, "cards"), {
      boardId, listId, title, order: Date.now(), createdAt: serverTimestamp(),
    });
  }
  