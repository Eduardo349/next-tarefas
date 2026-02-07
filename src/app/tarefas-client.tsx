"use client";

import { useState } from "react";
import NovaTarefa from "@/components/NovaTarefa";
import ListaTarefas from "@/components/ListaTarefas";
import {useContadorDeTarefas} from "@/hooks/useContadorDeTarefas";

type Tarefa = {
  id: number;
  texto: string;
  concluida: boolean;
};

export default function TarefasClient() {
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const total = useContadorDeTarefas(tarefas);

  function adicionarTarefa(texto: string) {
    setTarefas((prev) => [
      ...prev,
      { id: Date.now(), texto, concluida: false },
    ]);
  }

  function removerTarefa(id: number) {
    setTarefas((prev) => prev.filter((t) => t.id !== id));
  }

  function toggleTarefa(id: number) {
    setTarefas((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, concluida: !t.concluida } : t
      )
    );
  }

  return (
    <div className="bg-white p-6 rounded shadow w-full max-w-md">
      <h1 className="text-2xl font-bold mb-2">Minhas Tarefas</h1>
      <p className="text-sm text-gray-500 mb-4">
        Total de tarefas: {total}
      </p>

      <NovaTarefa onAdicionar={adicionarTarefa} />
      <ListaTarefas
        tarefas={tarefas}
        onRemover={removerTarefa}
        onToggle={toggleTarefa}
      />
    </div>
  );
}