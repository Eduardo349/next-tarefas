export type Tarefa = {
  id: number;
  titulo: string;
};

export const tarefasIniciais: Tarefa[] = [
  { id: 1, titulo: "Estudar Next.js 15" },
  { id: 2, titulo: "Aprender testes unitários" },
];

export async function buscarTarefas() {
  return Promise.resolve(tarefasIniciais);
}