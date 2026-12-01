import { render, screen } from "@testing-library/react";
import Home from "../app/(app)/page";
import { getLiveStatus, getProjects } from "../services/api";

jest.mock("../services/api", () => ({
  getLiveStatus: jest.fn(),
  getProjects: jest.fn(),
}));
jest.mock("../components/ui/Slider", () => function Slider() { return <div>Carrossel</div>; });
jest.mock("../components/ui/AgendaLives", () => function AgendaLives() { return <div>Agenda de lives</div>; });
jest.mock("../components/ui/Accordion", () => function Accordion() { return <div>Conteúdos</div>; });
jest.mock("../components/ui/ProjectCard", () => function ProjectCard() { return <div>Projeto</div>; });

const mockLiveStatus = jest.mocked(getLiveStatus);

beforeEach(() => {
  jest.mocked(getProjects).mockResolvedValue([]);
});

afterEach(() => {
  jest.resetAllMocks();
});

it("mostra a agenda e o alerta quando não há live", async () => {
  mockLiveStatus.mockResolvedValue({ isLive: false });
  render(<Home />);
  expect(await screen.findByText("Agenda de lives")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /ativar alertas na twitch/i })).toHaveAttribute("href", "https://twitch.tv/NoHandsNETO");
  expect(screen.getByRole("link", { name: /apoiar no apoia.se/i })).toHaveAttribute("href", "https://apoia.se/nohandsneto");
});

it.each([
  ["Twitch", "https://twitch.tv/NoHandsNETO", "Twitch Stream", "Twitch Chat", "parent"],
  ["YouTube", "https://www.youtube.com/watch?v=video123", "YouTube Stream", "YouTube Chat", "embed_domain"],
] as const)("mostra player e chat da %s usando o domínio atual", async (platform, liveUrl, playerTitle, chatTitle, hostParam) => {
  mockLiveStatus.mockResolvedValue({ isLive: true, platform, liveUrl });
  render(<Home />);
  expect(await screen.findByText(/AO VIVO AGORA/)).toBeInTheDocument();
  expect(screen.getByTitle(playerTitle)).toBeInTheDocument();
  const chat = screen.getByTitle(chatTitle);
  expect(new URL(chat.getAttribute("src")!).searchParams.get(hostParam)).toBe(window.location.hostname);
  expect(screen.queryByText("Agenda de lives")).not.toBeInTheDocument();
});

it("informa falha de consulta sem afirmar que a live está offline", async () => {
  mockLiveStatus.mockRejectedValue(new Error("indisponível"));
  const log = jest.spyOn(console, "error").mockImplementation(() => {});
  render(<Home />);
  expect(await screen.findByText(/não foi possível verificar o status/i)).toBeInTheDocument();
  expect(screen.getByText("Agenda de lives")).toBeInTheDocument();
  log.mockRestore();
});

it("mostra skeletons enquanto live e projetos estão carregando", () => {
  mockLiveStatus.mockReturnValue(new Promise(() => {}));
  jest.mocked(getProjects).mockReturnValue(new Promise(() => {}));
  render(<Home />);
  expect(screen.getByText(/verificando o status da transmissão/i)).toBeInTheDocument();
  expect(screen.getByRole("status", { name: /carregando projetos em destaque/i })).toBeInTheDocument();
});
