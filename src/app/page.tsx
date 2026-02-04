import TarefasClient from "./tarefas-client";

export default function Page() {
  return (
    <main className="min-h-screen flex justify-center items-start bg-gray-100 p-6">
      <TarefasClient />
    </main>
  );
}