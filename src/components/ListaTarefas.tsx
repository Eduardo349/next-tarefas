"use client";

type Tarefa = {
  id: number;
  texto: string;
  concluida: boolean;
};

type Props = {
  tarefas: Tarefa[];
  onRemover: (id: number) => void;
  onToggle: (id: number) => void;
};

export default function ListaTarefas({
  tarefas,
  onRemover,
  onToggle,
}: Props) {
  return (
    <ul className="space-y-2">
      {tarefas.map((tarefa) => (
        <li
          key={tarefa.id}
          className="flex items-center justify-between border p-2 rounded"
        >
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={tarefa.concluida}
              onChange={() => onToggle(tarefa.id)}
            />
            <span
              className={
                tarefa.concluida ? "line-through text-gray-400" : ""
              }
            >
              {tarefa.texto}
            </span>
          </label>

          <button
            onClick={() => onRemover(tarefa.id)}
            className="text-red-600 font-bold"
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}