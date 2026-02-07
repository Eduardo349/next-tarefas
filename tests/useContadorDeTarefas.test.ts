import { renderHook } from "@testing-library/react";
import { useContadorDeTarefas } from "@/hooks/useContadorDeTarefas";
import type { Tarefa } from "@/lib/tarefas";

describe("useContadorDeTarefas", () => {
  it("retorna a quantidade correta de tarefas", () => {
    const tarefas: Tarefa[] = [
      { id: 1, titulo: "Estudar Next.js 15" },
      { id: 2, titulo: "Aprender testes" },
    ];

    const { result } = renderHook(() =>
      useContadorDeTarefas(tarefas)
    );

    expect(result.current).toBe(2);
  });
});