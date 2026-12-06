"use client";

import { useToast } from "./Toast";

export function AddButton({ name }: { name: string }) {
  const toast = useToast();
  return (
    <button className="add" aria-label={`Ajouter ${name}`} onClick={() => toast(`Ajouté : ${name} (démo)`)}>
      <svg><use href="#plus" /></svg>
    </button>
  );
}
