import { render, screen } from "@testing-library/react";
import Conteudo from "../app/(app)/conteudo/page";
import { getLiveStatus } from "../services/api";
import { getYouTubeVideos } from "../services/youtube";
import { getInstagramPosts } from "../services/instagram";

jest.mock("next/server", () => ({ connection: jest.fn().mockResolvedValue(undefined) }));
jest.mock("../services/api", () => ({
  ...jest.requireActual("../services/api"),
  getLiveStatus: jest.fn(),
}));
jest.mock("../services/youtube", () => ({ getYouTubeVideos: jest.fn() }));
jest.mock("../services/cms", () => ({ getArticles: jest.fn().mockResolvedValue(jest.requireActual("../services/api").articles) }));
jest.mock("../services/instagram", () => ({ getInstagramPosts: jest.fn() }));
jest.mock("../components/ui/AgendaLives", () => function AgendaLives() { return <div>Agenda de lives</div>; });

it("exibe vídeos do feed e as matérias reais", async () => {
  jest.mocked(getLiveStatus).mockResolvedValue({ isLive: false });
  jest.mocked(getYouTubeVideos).mockResolvedValue([{ id: "video", title: "Vídeo real", date: "01/01/2021", url: "https://youtube.com/watch?v=video" }]);
  jest.mocked(getInstagramPosts).mockResolvedValue([{ id: "123", type: "Reel", date: "01/01/2021", url: "https://www.instagram.com/reel/abc/" }]);
  render(await Conteudo());
  expect(screen.getByRole("link", { name: /vídeo real/i })).toHaveAttribute("href", "https://youtube.com/watch?v=video");
  expect(screen.getByRole("link", { name: /ler matéria original.*conheça 10/i })).toHaveAttribute("href", "https://ge.globo.com/esports/noticia/conheca-10-jogadores-e-streamers-pcds.ghtml");
  expect(screen.queryByRole("link", { name: /ver bastidores/i })).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: /reel no instagram de 01\/01\/2021/i })).toHaveAttribute("href", "https://www.instagram.com/reel/abc/");
});

it("preserva agenda e matérias quando live e feed estão indisponíveis", async () => {
  jest.mocked(getLiveStatus).mockRejectedValue(new Error("live"));
  jest.mocked(getYouTubeVideos).mockRejectedValue(new Error("feed"));
  jest.mocked(getInstagramPosts).mockRejectedValue(new Error("instagram"));
  const log = jest.spyOn(console, "error").mockImplementation(() => {});
  render(await Conteudo());
  expect(screen.getByText(/não foi possível verificar o status/i)).toBeInTheDocument();
  expect(screen.getByText(/não foi possível carregar os vídeos/i)).toBeInTheDocument();
  expect(screen.getByText(/não foi possível carregar as publicações/i)).toBeInTheDocument();
  expect(screen.getByText("Agenda de lives")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /ler matéria original.*gamers pcd/i })).toBeInTheDocument();
  log.mockRestore();
});
