import Link from "next/link";
import { whatsappLink } from "@/services/contact";
import styles from "./servicos.module.css";

export const revalidate = 60;

export default function Servicos() {
  return (
    <div className={`container ${styles.page}`}>
      <h1>O que eu faço</h1>
      <div className={styles.cardsGrid}>
      <section className={styles.card} aria-labelledby="setup-title">
        <h2 id="setup-title">Setups &amp; Streamer.bot</h2>
        <p>Configuração de OBS Studio e Streamer.bot para streamers.</p>
        <div className={styles.actions}>
          <Link className="btn-secondary" href="/portfolio">Ver exemplos</Link>
          <a className="btn-primary" href={whatsappLink("Olá! Vi seu site e queria conversar sobre OBS Studio ou Streamer.bot.")} target="_blank" rel="noopener noreferrer">Conversar</a>
        </div>
      </section>

      <section className={styles.card} aria-labelledby="english-title">
        <h2 id="english-title">Inglês sem gramática travada</h2>
        <p>Correções de questões de vestibular e ENEM, além de dicas práticas de inglês.</p>
        <div className={styles.actions}>
          <Link className="btn-secondary" href="/conteudo">Ver correções e dicas</Link>
          <a className="btn-primary" href={whatsappLink("Olá! Vi seu site e queria pedir ajuda com inglês.")} target="_blank" rel="noopener noreferrer">Pedir ajuda</a>
        </div>
      </section>

      <section className={styles.card} aria-labelledby="development-title">
        <h2 id="development-title">Dev &amp; Automações</h2>
        <p>Desenvolvimento web e automações.</p>
        <div className={styles.actions}>
          <Link className="btn-secondary" href="/portfolio">Ver portfólio</Link>
          <a className="btn-primary" href={whatsappLink("Olá! Vi seu site e queria mandar uma ideia de projeto ou automação.")} target="_blank" rel="noopener noreferrer">Mandar uma ideia</a>
        </div>
      </section>
      </div>
    </div>
  );
}
