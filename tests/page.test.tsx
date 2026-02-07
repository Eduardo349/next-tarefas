import { render, screen } from "@testing-library/react";
import Page from "@/app/page";

describe("Page", () => {
  it("renderiza título e contador", () => {
    render(<Page />);

    expect(screen.getByText("Minhas Tarefas")).toBeInTheDocument();
    expect(screen.getByText(/Total de tarefas:/)).toBeInTheDocument();
  });
});