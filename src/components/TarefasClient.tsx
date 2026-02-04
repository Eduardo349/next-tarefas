"use client";

import { useState } from "react";
import NovaTarefa from "./NovaTarefa";

export default function TarefasClient() {
  const [tarefas, setTarefas] = useState<string[]>([]);

  function adicionarTarefa(tarefa: string) {
    setTarefas([...tarefas, tarefa]);
  }

  return (
    <div>
      <NovaTarefa onAdicionar={adicionarTarefa} />

      <ul>
        {tarefas.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </div>
  );
}