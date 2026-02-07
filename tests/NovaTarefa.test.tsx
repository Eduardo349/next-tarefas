import { render, screen, fireEvent } from "@testing-library/react";
import NovaTarefa from "@/components/NovaTarefa";

describe("NovaTarefa", () => {
  it("renderiza input e botão", () => {
    render(<NovaTarefa onAdicionar={jest.fn()} />);

    expect(screen.getByPlaceholderText("Digite uma tarefa")).toBeInTheDocument();
    expect(screen.getByText("Adicionar")).toBeInTheDocument();
  });

  it("chama onAdicionar ao submeter", () => {
    const mockAdicionar = jest.fn();

    render(<NovaTarefa onAdicionar={mockAdicionar} />);

    fireEvent.change(screen.getByPlaceholderText("Digite uma tarefa"), {
      target: { value: "Nova tarefa teste" },
    });

    fireEvent.click(screen.getByText("Adicionar"));

    expect(mockAdicionar).toHaveBeenCalledWith("Nova tarefa teste");
  });

  it("não permite enviar input vazio", () => {
    const mockAdicionar = jest.fn();

    render(<NovaTarefa onAdicionar={mockAdicionar} />);
    fireEvent.click(screen.getByText("Adicionar"));

    expect(mockAdicionar).not.toHaveBeenCalled();
  });
});