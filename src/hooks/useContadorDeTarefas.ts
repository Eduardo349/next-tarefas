import { useMemo } from "react";
import { Tarefa } from "@/lib/tarefa";

type Tarefa = {
  id: number;
  texto: string;
  concluida: boolean;
};

export function useContadorDeTarefas(tarefas: Tarefa[]) {
  const total = useMemo(() => tarefas.length, [tarefas]);
  return total;
}