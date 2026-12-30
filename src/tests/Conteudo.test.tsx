import { render, screen } from "@testing-library/react";
import Conteudo from "../app/(app)/conteudo/page";

jest.mock("../components/ui/AgendaLives", () => function AgendaLives() {
  return <div>Agenda permanente</div>;
});

jest.mock("../components/ui/Accordion", () => function Accordion() {
  return <div>Lista de categorias</div>;
});

it("exibe agenda permanente e categorias de conteúdo", () => {
  render(<Conteudo />);
  expect(screen.getByRole("heading", { name: "Conteúdo", level: 1 })).toBeInTheDocument();
  expect(screen.getByText("Agenda permanente")).toBeInTheDocument();
  expect(screen.getByText("Lista de categorias")).toBeInTheDocument();
});
