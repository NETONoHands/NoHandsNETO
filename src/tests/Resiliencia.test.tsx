import { fireEvent, render, screen, within } from "@testing-library/react";
import ErrorPage from "../app/(app)/error";
import NotFound from "../app/(app)/not-found";
import Loading from "../app/(app)/loading";
import ArticleCard from "../components/ui/ArticleCard";

it("oferece navegação acessível na página 404", () => {
  render(<NotFound />);
  expect(screen.getByRole("heading", { name: /404.*página não encontrada/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /voltar à home/i })).toHaveAttribute("href", "/");
  expect(screen.getByRole("link", { name: /conhecer serviços/i })).toHaveAttribute("href", "/servicos");
});

it("permite tentar novamente após uma falha", () => {
  const reset = jest.fn();
  const log = jest.spyOn(console, "error").mockImplementation(() => {});
  render(<ErrorPage error={new Error("falha")} reset={reset} />);
  fireEvent.click(screen.getByRole("button", { name: /tentar novamente/i }));
  expect(reset).toHaveBeenCalledTimes(1);
  expect(log).toHaveBeenCalled();
  log.mockRestore();
});

it("expõe apenas uma mensagem de carregamento aos leitores de tela", () => {
  render(<Loading />);
  const status = screen.getByRole("status", { name: /carregando conteúdo/i });
  expect(within(status).getByText(/aguarde/i)).toBeInTheDocument();
});

it("exibe o link de bastidores somente quando o detalhe e o slug estão disponíveis", () => {
  const article = { id: "1", title: "Matéria", source: "Fonte", date: "2021", summary: "Descrição", externalUrl: "https://example.com", hasInternalDetail: false };
  const { rerender } = render(<ArticleCard article={article} />);
  expect(screen.getByRole("link", { name: /ler matéria original/i })).toHaveAttribute("href", article.externalUrl);
  expect(screen.queryByRole("link", { name: /ver bastidores/i })).not.toBeInTheDocument();
  rerender(<ArticleCard article={{ ...article, internalSlug: "uma-materia" }} />);
  expect(screen.queryByRole("link", { name: /ver bastidores/i })).not.toBeInTheDocument();
  rerender(<ArticleCard article={{ ...article, hasInternalDetail: true }} />);
  expect(screen.queryByRole("link", { name: /ver bastidores/i })).not.toBeInTheDocument();
  rerender(<ArticleCard article={{ ...article, hasInternalDetail: true, internalSlug: "uma-materia" }} />);
  expect(screen.getByRole("link", { name: /ver bastidores/i })).toHaveAttribute("href", "/conteudo/materias/uma-materia");
});
