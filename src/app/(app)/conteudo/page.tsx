import Accordion from "@/components/ui/Accordion";
import AgendaLives from "@/components/ui/AgendaLives";
import styles from "./conteudo.module.css";

export const metadata = {
  title: "Conteúdo | NoHandsNETO",
  description:
    "Lives, playlists, artigos e participações de NoHandsNETO.",
};

export default function Conteudo() {
  return (
    <div className={`container ${styles.container}`}>
      <header>
        <h1 className={styles.title}>Conteúdo</h1>
        <p className={styles.introText}>
          Lives, jogos, inglês, matérias e participações.
        </p>
      </header>

      <section aria-labelledby="lives-schedule-title">
        <h2 id="lives-schedule-title" className="sr-only">Agenda de lives</h2>
        <AgendaLives />
      </section>

      <section aria-labelledby="content-gallery-title">
        <h2 id="content-gallery-title" className={styles.sectionTitle}>
          Conteúdo por categoria
        </h2>
        <Accordion />
      </section>
    </div>
  );
}
