"use client";

import { useState } from "react";

type Props = {
  onAdicionar: (texto: string) => void;
};

export default function NovaTarefa({ onAdicionar }: Props) {
  const [texto, setTexto] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!texto.trim()) return;

    onAdicionar(texto);
    setTexto("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Digite uma tarefa"
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        className="border px-3 py-2 rounded w-full"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Adicionar
      </button>
    </form>
  );
}