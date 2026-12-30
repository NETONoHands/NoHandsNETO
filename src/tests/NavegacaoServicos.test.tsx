import { fireEvent, render, screen, within } from "@testing-library/react";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import Quem from "../app/(app)/quem/page";
import { getLiveStatus } from "../services/api";

jest.mock("next/navigation", () => ({ usePathname: () => "/servicos" }));
jest.mock("../services/api", () => ({ getLiveStatus: jest.fn() }));

it("destaca O que faço nas navegações desktop e mobile", async () => {
  jest.mocked(getLiveStatus).mockResolvedValue({ isLive: false });
  render(<Header />);
  const desktop = screen.getByRole("navigation", { name: "Navegação Principal" });
  const links = within(desktop).getAllByRole("link");
  expect(links[0]).toHaveTextContent("Home");
  expect(links[1]).toHaveTextContent("O que faço");
  expect(links[1]).toHaveAttribute("aria-current", "page");
  expect(links[1]).toHaveAttribute("href", "/servicos");

  fireEvent.click(screen.getByRole("button", { name: "Abrir menu de navegação" }));
  const mobile = screen.getByRole("navigation", { name: "Navegação Mobile" });
  const mobileLinks = within(mobile).getAllByRole("link");
  expect(mobileLinks[1]).toHaveTextContent("O que faço");
  expect(mobileLinks[1]).toHaveAttribute("aria-current", "page");
});

it("inclui a navegação atual no rodapé", () => {
  render(<><Quem /><Footer /></>);
  expect(screen.getByRole("link", { name: "O que faço" })).toHaveAttribute("href", "/servicos");
  expect(screen.getByRole("link", { name: "Portfólio" })).toHaveAttribute("href", "/portfolio");
  expect(screen.getByRole("link", { name: "Contato" })).toHaveAttribute("href", "/contato");
});
