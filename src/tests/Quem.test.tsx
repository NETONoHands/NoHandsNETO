import { render, screen, within } from "@testing-library/react";
import Quem, { metadata } from "../app/(app)/quem/page";

const casas = [
  ["2011", "Saí pra almoçar e não voltei até hoje.", "Acidente de moto e lesão medular. O jogo mudou de tabuleiro, mas não acabou."],
  ["2011", "Voltei do coma pedindo internet.", "Notebook, mesinha improvisada na cama e minha mãe acessando a rede por mim, seguindo minhas instruções."],
  ["2011–2014", "Fase câmera e voz.", "Mouse por câmera, voz só em inglês — o inglês me salvou."],
  ["2014", "Achei o item certo.", "O QuadStick, controle que se usa com a boca. Problema: sem dinheiro pra comprar."],
  ["2015", "Mandei a carta.", "Pedi ajuda pra AbleGamers, achando que nem atendiam o Brasil. No mesmo ano, comecei a criar conteúdo."],
  ["2016", "A mesa em C.", "Desenhei com a mãe do Pedro. O tampo inclinado fazia tudo escorregar, consertei em 2026. Foi a transição pro desktop."],
  ["2017", "A resposta chegou.", "Controle enviado pra minha casa. O gratuito custou quase R$ 900,00 na alfândega."],
  ["2017–2018", "Item no inventário, sem poder equipar.", "Faltava o suporte: braço articulado de músico e suporte de GPS de veículos segurando o QuadStick."],
  ["2018", "Desbloqueei o FPS.", "QuadStick + F300. Apex, oito, dez kills. Eu, que nunca tinha jogado online. Empolguei."],
  ["2018 em diante", "Xadrez mental.", "Valorant: menos memória muscular, mais raciocínio. Rank baixo, orgulho alto."],
  ["2025/26", "Nova classe: dev.", "Programação, curso, estágio e ferramentas próprias: autoCut, autoEditor e este site."],
  ["Hoje", "Nem comecei a caminhada.", "Jogo com a boca, crio com a cabeça. Na vida não tem loop, a gente joga esse roguelike uma vez, então bora aproveitar a casa em que a gente está."],
];

it("apresenta as doze casas aprovadas na ordem de leitura", () => {
  render(<Quem />);

  expect(screen.getByRole("heading", { name: "Quem é o Neto?", level: 1 })).toBeInTheDocument();
  expect(screen.getByText("O jogo da vida, sem loop: uma passada só, do começo ao fim.")).toBeInTheDocument();
  const lista = screen.getByRole("list", { name: "Casas da história do Neto" });
  const itens = within(lista).getAllByRole("listitem");
  expect(itens).toHaveLength(12);

  casas.forEach(([ano, titulo, texto], index) => {
    const item = within(itens[index]);
    expect(item.getByText(`Casa ${index + 1}`)).toBeInTheDocument();
    expect(item.getByText(ano, { exact: true })).toBeInTheDocument();
    expect(item.getByRole("heading", { name: titulo })).toBeInTheDocument();
    expect(item.getByText(texto, { exact: true })).toBeInTheDocument();
  });
});

it("oferece os dois caminhos finais e metadata da página", () => {
  render(<Quem />);

  expect(screen.getByRole("link", { name: "Ver meu conteúdo" })).toHaveAttribute("href", "/conteudo");
  expect(screen.getByRole("link", { name: "Conversar comigo" })).toHaveAttribute("href", "/contato");
  expect(metadata.title).toBe("Quem é o Neto? | NoHandsNETO");
  expect(metadata.description).toContain("acidente de 2011");
});
