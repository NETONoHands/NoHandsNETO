import { render, screen } from "@testing-library/react";
import Servicos from "../app/(app)/servicos/page";

describe("Página de serviços", () => {
  it("apresenta os três cards em formato de conversa", async () => {
    render(await Servicos());
    expect(screen.getByRole("heading", { name: "O que eu faço", level: 1 })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Setups & Streamer.bot" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Inglês sem gramática travada" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Dev & Automações" })).toBeInTheDocument();
    const links = screen.getAllByRole("link");
    expect(links.some((link) => link.getAttribute("href") === "/portfolio")).toBe(true);
    expect(links.some((link) => link.textContent === "Pedir ajuda")).toBe(true);
  });
});
