import { render, screen } from "@testing-library/react";
import Page from "@/app/page";

describe("Page", () => {
  it("renderiza tarefas iniciais", async () => {
    const PageRenderizada = await Page();
    render(PageRenderizada);

    expect(screen.getByText("Lista de Tarefas")).toBeInTheDocument();
    expect(screen.getByText("Estudar Next.js 15")).toBeInTheDocument();
    expect(screen.getByText("Aprender testes unitários")).toBeInTheDocument();
  });
});