import Link from "next/link";
import styles from "./quem.module.css";

export const metadata = {
  title: "Quem é o Neto? | NoHandsNETO",
  description:
    "A história do Neto (NoHandsNETO) em casas de tabuleiro: do acidente de 2011 ao QuadStick, do FPS ao código — jogando com a boca, criando com a cabeça.",
};

const casas = [
  {
    ano: "2011",
    titulo: "Saí pra almoçar e não voltei até hoje.",
    texto: "Acidente de moto e lesão medular. O jogo mudou de tabuleiro, mas não acabou.",
  },
  {
    ano: "2011",
    titulo: "Voltei do coma pedindo internet.",
    texto: "Notebook, mesinha improvisada na cama e minha mãe acessando a rede por mim, seguindo minhas instruções.",
  },
  {
    ano: "2011–2014",
    titulo: "Fase câmera e voz.",
    texto: "Mouse por câmera, voz só em inglês — o inglês me salvou.",
  },
  {
    ano: "2014",
    titulo: "Achei o item certo.",
    texto: "O QuadStick, controle que se usa com a boca. Problema: sem dinheiro pra comprar.",
  },
  {
    ano: "2015",
    titulo: "Mandei a carta.",
    texto: "Pedi ajuda pra AbleGamers, achando que nem atendiam o Brasil. No mesmo ano, comecei a criar conteúdo.",
    id: "ablegamers",
  },
  {
    ano: "2016",
    titulo: "A mesa em C.",
    texto: "Desenhei com a mãe do Pedro. O tampo inclinado fazia tudo escorregar, consertei em 2026. Foi a transição pro desktop.",
  },
  {
    ano: "2017",
    titulo: "A resposta chegou.",
    texto: "Controle enviado pra minha casa. O gratuito custou quase R$ 900,00 na alfândega.",
  },
  {
    ano: "2017–2018",
    titulo: "Item no inventário, sem poder equipar.",
    texto: "Faltava o suporte: braço articulado de músico e suporte de GPS de veículos segurando o QuadStick.",
  },
  {
    ano: "2018",
    titulo: "Desbloqueei o FPS.",
    texto: "QuadStick + F300. Apex, oito, dez kills. Eu, que nunca tinha jogado online. Empolguei.",
  },
  {
    ano: "2018 em diante",
    titulo: "Xadrez mental.",
    texto: "Valorant: menos memória muscular, mais raciocínio. Rank baixo, orgulho alto.",
  },
  {
    ano: "2025/26",
    titulo: "Nova classe: dev.",
    texto: "Programação, curso, estágio e ferramentas próprias: autoCut, autoEditor e este site.",
  },
  {
    ano: "Hoje",
    titulo: "Nem comecei a caminhada.",
    texto: "Jogo com a boca, crio com a cabeça. Na vida não tem loop, a gente joga esse roguelike uma vez, então bora aproveitar a casa em que a gente está.",
  },
];

export default function Quem() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.intro}>
        <h1>Quem é o Neto?</h1>
        <p>O jogo da vida, sem loop: uma passada só, do começo ao fim.</p>
      </header>

      <ol className={styles.board} aria-label="Casas da história do Neto">
        {casas.map((casa, index) => (
          <li
            key={casa.titulo}
            id={casa.id}
            className={`${styles.space} ${index === casas.length - 1 ? styles.finalSpace : ""}`}
          >
            <article className={styles.card}>
              <span className={styles.number}>Casa {index + 1}</span>
              <span className={styles.year}>{casa.ano}</span>
              <h2>{casa.titulo}</h2>
              <p>{casa.texto}</p>
            </article>
          </li>
        ))}
      </ol>

      <nav className={styles.actions} aria-label="Continuar a conversa">
        <Link href="/conteudo" className="btn-primary">Ver meu conteúdo</Link>
        <Link href="/contato" className="btn-secondary">Conversar comigo</Link>
      </nav>
    </div>
  );
}
