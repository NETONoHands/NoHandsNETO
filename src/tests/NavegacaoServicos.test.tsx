import { fireEvent, render, screen, within } from "@testing-library/react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Quem from "../app/(app)/quem/page";
import { getLiveStatus } from "../services/api";

jest.mock("next/navigation", () => ({ usePathname: () => "/servicos" }));
jest.mock("../services/api", () => ({ getLiveStatus: jest.fn() }));

it("destaca serviços após Home nas navegações desktop e mobile", async () => {
  jest.mocked(getLiveStatus).mockResolvedValue({ isLive: false });
  render(<Header />);
  const desktop = screen.getByRole("navigation", { name: "Navegação Principal" });
  const links = within(desktop).getAllByRole("link");
  expect(links[0]).toHaveTextContent("Home");
  expect(links[1]).toHaveTextContent("Serviços");
  expect(links[1]).toHaveAttribute("aria-current", "page");
  expect(links[1]).toHaveAttribute("href", "/servicos");

  fireEvent.click(screen.getByRole("button", { name: "Abrir menu de navegação" }));
  const mobile = screen.getByRole("navigation", { name: "Navegação Mobile" });
  const mobileLinks = within(mobile).getAllByRole("link");
  expect(mobileLinks[1]).toHaveTextContent("Serviços");
  expect(mobileLinks[1]).toHaveAttribute("aria-current", "page");
});

it("inclui serviços no rodapé e no CTA após QuebraDev", () => {
  render(<><Quem /><Footer /></>);
  const cta = screen.getByRole("region", { name: /precisa de ajuda com seu setup/i });
  expect(within(cta).getByRole("link", { name: /ver tabela de serviços/i })).toHaveAttribute("href", "/servicos");
  expect(within(cta).getByRole("link", { name: /entrar em contato/i })).toHaveAttribute("href", "/contato");
  expect(screen.getByRole("link", { name: "Serviços & Consultoria" })).toHaveAttribute("href", "/servicos");
});
