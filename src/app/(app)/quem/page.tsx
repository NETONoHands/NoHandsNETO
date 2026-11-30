import React from "react";
import Link from "next/link";
import styles from "./quem.module.css";

export const metadata = {
  title: "Quem é o Neto? | NoHandsNETO",
  description: "Conheça a história do Neto (NoHandsNETO). Saiba mais sobre sua jornada de superação, como programa sem usar as mãos e sua atuação pela acessibilidade.",
};

export default function Quem() {
  const timelineItems = [
    {
      year: "2017",
      title: "O Acidente",
      desc: "Um acidente automobilístico resultou em uma lesão medular na altura C4-C5, deixando-o tetraplégico. Começava um período de intensa reabilitação e busca por novas formas de autonomia.",
      align: "left",
    },
    {
      year: "2019",
      title: "O Reencontro com a Tecnologia",
      desc: "Descoberta das tecnologias assistivas. Neto aprendeu a navegar no computador e a escrever códigos novamente usando softwares de rastreamento ocular e switches físicos.",
      align: "right",
    },
    {
      year: "2021",
      title: "Parceria com Able Gamers Brasil",
      desc: "Tornou-se embaixador e voluntário da Able Gamers Brasil, atuando na conscientização da indústria de games sobre recursos acessíveis e ajudando outros PcDs a jogar.",
      align: "left",
    },
    {
      year: "2023",
      title: "Início das Streams (NoHandsNETO)",
      desc: "Lançamento dos canais na Twitch e YouTube para demonstrar gameplays e live coding prático, educando e divertindo a comunidade de forma interativa.",
      align: "right",
    },
    {
      year: "2026",
      title: "Referência em Acessibilidade",
      desc: "Trabalho ativo prestando consultorias de acessibilidade digital para empresas de tecnologia, mantendo bibliotecas open-source e palestrando sobre diversidade no TI.",
      align: "left",
    },
  ];

  const setupItems = [
    {
      icon: "👁️",
      name: "Tobii Eye Tracker 5",
      desc: "Dispositivo que rastreia os movimentos oculares com precisão, permitindo controlar o cursor do mouse na tela do computador simplesmente olhando para as opções.",
    },
    {
      icon: "🌬️",
      name: "Sip-and-Puff Switch",
      desc: "Controle de sopro e sucção. Um tubo plástico conectado a sensores pneumáticos: soprar realiza o clique esquerdo do mouse; sugar realiza o clique direito.",
    },
    {
      icon: "🗣️",
      name: "Talon Voice",
      desc: "Software de controle de voz avançado que permite ditar códigos, navegar em estruturas complexas do sistema operacional e criar atalhos personalizados para digitação ágil.",
    },
  ];

  return (
    <div className="container" style={{ padding: "4rem 1.5rem" }}>
      {/* Intro section */}
      <section className={styles.introSection} aria-labelledby="about-main-title">
        <div>
          <h1 id="about-main-title" className={styles.title}>
            Quem é o Neto?
          </h1>
          <p className={styles.lead}>
            Olá! Sou o Neto, também conhecido na internet como <strong>NoHandsNETO</strong>. Sou desenvolvedor front-end,
            streamer e embaixador da acessibilidade digital.
          </p>
          <p className={styles.text}>
            Após sofrer um acidente em 2017 que reduziu meus movimentos do pescoço para baixo, reencontrei minha paixão
            pela computação através da tecnologia assistiva. Hoje, utilizo ferramentas de ponta para provar que a mente e a
            determinação não conhecem limites físicos.
          </p>
          <p className={styles.text}>
            Meu objetivo principal é desenvolver soluções web elegantes e promover a cultura de que a acessibilidade não é
            um recurso secundário, mas sim um pilar fundamental da internet e do entretenimento.
          </p>
        </div>
        <div className={styles.visualPlaceholder} aria-hidden="true">
          <span style={{ fontSize: "4rem" }}>♿💻🎮</span>
          <p style={{ margin: 0, fontWeight: "bold" }}>Neto | NoHandsNETO</p>
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", maxWidth: "80%" }}>
            Quadriplegic Dev &amp; Streamer
          </p>
        </div>
      </section>

      {/* Story Sections */}
      <section id="acidente" aria-labelledby="story-accident-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <h2 id="story-accident-title" className="title" style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>
          Minha História: O Acidente e a Vida PcD
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <p className={styles.text}>
            Em 2017, minha vida mudou radicalmente. Um grave acidente automobilístico causou uma fratura na coluna cervical,
            lesionando minha medula na altura das vértebras C4 e C5. Como consequência, perdi os movimentos e a sensibilidade
            dos braços e pernas (tetraplegia).
          </p>
          <p className={styles.text}>
            O processo de aceitação e reabilitação hospitalar foi desafiador. Reaprender a viver em uma nova realidade,
            agora como uma Pessoa com Deficiência (PcD), exigiu resiliência. Foi durante esse processo que percebi que, embora
            meu corpo estivesse limitado, minhas capacidades intelectuais continuavam intactas.
          </p>
          <div className={styles.textHighlight}>
            &ldquo;A tecnologia foi o canal que me devolveu a liberdade. Quando descobri que era possível controlar uma
            tela com os olhos, percebi que poderia voltar a criar coisas incríveis no mundo digital.&rdquo;
          </div>
          <p className={styles.text}>
            A partir desse momento, mergulhei de cabeça no aprendizado de ferramentas de acessibilidade para computadores.
            A programação, que antes era um hobby ou curiosidade, tornou-se minha profissão e meu principal meio de expressão.
            Escrever códigos me trouxe de volta a sensação de autonomia e utilidade.
          </p>
        </div>
      </section>

      {/* Setup / ComoSection */}
      <section id="como" aria-labelledby="story-setup-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <h2 id="story-setup-title" className="title" style={{ fontSize: "2rem", marginBottom: "1rem" }}>
          Como eu programo e jogo?
        </h2>
        <p className={styles.text}>
          Muitas pessoas se perguntam: &quot;Como é possível programar linhas de código complexas ou jogar jogos difíceis
          sem usar as mãos?&quot; A resposta está na combinação de hardware adaptado e softwares de tecnologia assistiva.
          Este é o meu setup de trabalho diário:
        </p>

        <div className={styles.setupGrid}>
          {setupItems.map((item) => (
            <div key={item.name} className={styles.setupCard}>
              <span className={styles.setupIcon} aria-hidden="true">
                {item.icon}
              </span>
              <h3 className={styles.setupName}>{item.name}</h3>
              <p className={styles.setupDesc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section id="quando" aria-labelledby="story-timeline-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <h2 id="story-timeline-title" className="title" style={{ fontSize: "2rem", marginBottom: "1.5rem", textAlign: "center" }}>
          Onde e Quando: Minha Linha do Tempo
        </h2>
        <div className={styles.timeline}>
          {timelineItems.map((item, index) => (
            <div
              key={item.year}
              className={`${styles.timelineItem} ${item.align === "left" ? styles.timelineLeft : styles.timelineRight}`}
            >
              <div className={styles.timelineDot} />
              <div className={styles.timelineContent}>
                <span className={styles.timelineYear}>{item.year}</span>
                <h3 className={styles.timelineTitle}>{item.title}</h3>
                <p className={styles.timelineDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Able Gamers Advocacy */}
      <section id="ablegamers" aria-labelledby="story-ablegamers-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <h2 id="story-ablegamers-title" className="title" style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>
          Able Gamers &amp; Ativismo PcD
        </h2>
        <p className={styles.text}>
          Minha relação com a <strong>Able Gamers Brasil</strong> nasceu da paixão em comum pelos jogos eletrônicos.
          Os games sempre foram meu refúgio e, após o acidente, o desejo de voltar a jogar foi um grande motivador. Quando
          consegui retornar aos campos de batalha virtuais através do meu setup adaptado, percebi que precisava ajudar
          outras pessoas a experimentarem a mesma alegria.
        </p>
        <p className={styles.text}>
          Como embaixador, participo de painéis, avalio recursos de acessibilidade em novos lançamentos e ajudo a espalhar
          a mensagem de inclusão da instituição. Jogar videogame não é apenas lazer; para muitas pessoas com deficiência severa,
          é a única oportunidade de socialização sem barreiras físicas, onde correm, competem e fazem amigos em igualdade de condições.
        </p>
      </section>

      {/* QuebraDev section */}
      <section id="quebradev" aria-labelledby="story-quebradev-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem", marginBottom: "2rem" }}>
        <h2 id="story-quebradev-title" className="title" style={{ fontSize: "2rem", marginBottom: "1.5rem" }}>
          Coletivo QuebraDev
        </h2>
        <p className={styles.text}>
          A tecnologia e a acessibilidade digital precisam alcançar todas as camadas da sociedade. Minha atuação junto ao
          <strong>Coletivo QuebraDev</strong> foca exatamente nisso: levar discussões sobre inclusão, programação e hardware assistivo
          para comunidades periféricas do Brasil. Acreditamos que a tecnologia deve ser democratizada e debatida
          de forma aberta, rompendo barreiras sociais e geográficas.
        </p>
      </section>

      <section aria-labelledby="services-cta-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem", marginBottom: "2rem" }}>
        <div className="glow-card" style={{ textAlign: "center", padding: "3rem 2rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" }}>
          <h2 id="services-cta-title" style={{ fontSize: "2rem", margin: 0 }}>Precisa de Ajuda com Seu Setup ou Automação?</h2>
          <p style={{ color: "var(--text-secondary)", maxWidth: "650px", margin: 0, fontSize: "1.1rem" }}>
            Além da produção de conteúdo e ativismo, ofereço consultorias de acessibilidade web, aulas particulares de inglês e otimização profissional de transmissões (OBS + Streamer.bot).
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
            <Link className="btn-primary" href="/servicos">Ver Tabela de Serviços &amp; Pacotes</Link>
            <Link className="btn-secondary" href="/contato">Entrar em Contato</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
