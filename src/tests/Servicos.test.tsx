import { render, screen, within } from "@testing-library/react";
import Servicos from "../app/servicos/page";

describe("Página de serviços", () => {
  it("apresenta os preços e abre uma mensagem específica para cada pacote", () => {
    render(<Servicos />);
    const table = screen.getByRole("table", { name: /comparação de preços/i });
    for (const [name, price] of [["Básico", "R$ 100"], ["Intermediário", "R$ 220"], ["Avançado", "R$ 450"]]) {
      const row = within(table).getByRole("row", { name: new RegExp(name, "i") });
      expect(row).toHaveTextContent(price);
      expect(row).toHaveTextContent("Escopo e entregáveis a combinar");
      const link = within(row).getByRole("link", { name: /whatsapp/i });
      const url = new URL(link.getAttribute("href")!);
      expect(url.pathname).toBe("/5516994579141");
      expect(url.searchParams.get("text")).toContain(name);
    }
  });

  it("mostra as opções de inglês e contato pré-formatado", () => {
    render(<Servicos />);
    expect(screen.getByText("Uma aula por semana")).toBeInTheDocument();
    expect(screen.getByText("Duas aulas por semana")).toBeInTheDocument();
    expect(screen.getByText("Cursos intensivos e preparatórios")).toBeInTheDocument();
    const link = screen.getByRole("link", { name: /agendar aula experimental pelo whatsapp/i });
    expect(new URL(link.getAttribute("href")!).searchParams.get("text")).toContain("aula experimental");
  });
});
