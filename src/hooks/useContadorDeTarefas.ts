import { useMemo } from "react";

type Tarefa = {
  id: number;
  texto: string;
  concluida: boolean;
};

export default function useContadorDeTarefas(tarefas: Tarefa[]) {
  const total = useMemo(() => {
    return tarefas.length;
  }, [tarefas]);

  return total;
}