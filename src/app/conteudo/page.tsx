import React from "react";
import Link from "next/link";
import { getLiveStatus, getLiveSchedule } from "../../services/api";
import AgendaLives from "../../components/ui/AgendaLives";
import styles from "./conteudo.module.css";

export const metadata = {
  title: "Conteúdo e Lives | NoHandsNETO",
  description:
    "Assista às gameplays adaptadas, lives de desenvolvimento e entrevistas do Neto (NoHandsNETO). Acesse os vídeos, palestras, agenda de streams e media kit.",
};

export default async function Conteudo() {
  const liveStatus = await getLiveStatus();

  const videos = [
    {
      id: "v1",
      title: "Como programar sem usar as mãos? Minha rotina e setup de dev PcD",
      platform: "YouTube",
      duration: "15:20",
      date: "18/06/2026",
      views: "1.2k views",
      emoji: "📺",
    },
    {
      id: "v2",
      title: "Acessibilidade na Web: Introdução prática às diretrizes ARIA",
      platform: "YouTube",
      duration: "22:45",
      date: "14/06/2026",
      views: "850 views",
      emoji: "💻",
    },
    {
      id: "v3",
      title: "Able Gamers Brasil: Como ajudamos pessoas PcD a jogar",
      platform: "YouTube",
      duration: "18:10",
      date: "10/06/2026",
      views: "2.5k views",
      emoji: "🎮",
    },
    {
      id: "v4",
      title: "Entrevista com o time do QuebraDev: Tecnologia das bordas pras bordas",
      platform: "YouTube",
      duration: "45:30",
      date: "05/06/2026",
      views: "930 views",
      emoji: "🗣️",
    },
    {
      id: "v5",
      title: "Configurando o Tobii Eye Tracker 5 para produtividade no VS Code",
      platform: "YouTube",
      duration: "12:15",
      date: "01/06/2026",
      views: "1.7k views",
      emoji: "⚙️",
    },
    {
      id: "v6",
      title: "Gameplay adaptada: Detonando chefões em Elden Ring só com os olhos",
      platform: "YouTube",
      duration: "28:40",
      date: "25/05/2026",
      views: "5.4k views",
      emoji: "⚔️",
    },
  ];

  const articles = [
    {
      title: "Tecnologia Assistiva e Inclusão no Mercado de TI",
      source: "Época Negócios",
      date: "Maio, 2026",
      desc: "Uma entrevista detalhada sobre as barreiras que pessoas com deficiência física enfrentam ao entrar na área de programação e como empresas podem se adaptar.",
      url: "https://epocanegocios.globo.com/exemplo",
    },
    {
      title: "Jogar videogame sem as mãos é possível? Conheça os embaixadores da acessibilidade",
      source: "SBT Games",
      date: "Março, 2026",
      desc: "Matéria especial apresentando o trabalho de divulgação e reabilitação realizado pela Able Gamers Brasil e os setups adaptados.",
      url: "https://sbt.com.br/games/exemplo",
    },
    {
      title: "Fronteiras da Acessibilidade Digital nas Periferias",
      source: "Podcast QuebraDev",
      date: "Janeiro, 2026",
      desc: "Episódio focado em debater como as tecnologias assistivas são caras e de difícil acesso, e a importância de iniciativas locais de inclusão.",
      url: "https://quebradev.com.br/exemplo",
    },
  ];

  const events = [
    {
      date: "14/11/2025",
      title: "Palestra: Acessibilidade Web além das tags HTML semânticas",
      event: "FrontIn Sampa 2025",
      location: "São Paulo, SP (Presencial)",
    },
    {
      date: "08/08/2025",
      title: "Painel: Como jogos acessíveis combatem o isolamento social",
      event: "Campus Party Brasil 2025",
      location: "São Paulo, SP (Presencial)",
    },
    {
      date: "22/10/2024",
      title: "Talk: Superando Limites e Programando com os Olhos",
      event: "TEDx USP 2024",
      location: "São Paulo, SP (Presencial & Gravado)",
    },
  ];

  return (
    <div className="container" style={{ padding: "4rem 1.5rem" }}>
      {/* Page Header */}
      <section aria-labelledby="content-page-title">
        <h1 id="content-page-title" className={styles.title}>
          Hub de Conteúdo &amp; Mídia
        </h1>
        <p className={styles.introText}>
          Aqui você encontra minhas streams, vídeos tutoriais, matérias para a imprensa e minha agenda de palestras sobre
          tecnologia assistiva e jogos inclusivos.
        </p>
      </section>

      {/* Live Stream Stream Section */}
      {liveStatus.isLive && liveStatus.liveUrl && (
        <section aria-labelledby="live-section-title">
          <div className={styles.liveContainer}>
            {/* Embed layout placeholder */}
            <div className={styles.videoWrapper}>
              {/* Note: In production this would render a twitch/youtube player iframe. Using a placeholder for demo. */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: "100%",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "radial-gradient(circle, rgba(168, 85, 247, 0.2) 0%, rgba(8, 9, 15, 1) 100%)",
                }}
              >
                <span style={{ fontSize: "4rem", animation: "bounce 2s infinite" }}>📺</span>
                <span style={{ marginTop: "1rem", fontWeight: "bold", fontSize: "1.2rem" }}>
                  Player de Transmissão Integrado
                </span>
                <a href={liveStatus.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ marginTop: "1rem" }}>
                  Assistir Diretamente na Twitch
                </a>
              </div>
            </div>

            <div className={styles.liveDetails}>
              <span className={styles.liveBadge}>● Ao Vivo</span>
              <h2 className={styles.liveStatusTitle}>{liveStatus.title}</h2>
              <p className={styles.liveDesc}>
                Estou jogando <strong>{liveStatus.game}</strong> agora mesmo e batendo um papo com a galera sobre
                acessibilidade no código! Venha interagir no chat.
              </p>
              <div style={{ display: "flex", gap: "1rem" }}>
                <a href={liveStatus.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  Entrar no Chat da Live
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Weekly Schedule */}
      <section aria-labelledby="lives-schedule-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <h2 id="lives-schedule-title" className="sr-only">
          Agenda de Lives
        </h2>
        <AgendaLives />
      </section>

      {/* Video Gallery */}
      <section aria-labelledby="videos-gallery-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <h2 id="videos-gallery-title" className="title" style={{ fontSize: "2rem", marginBottom: "2rem" }}>
          Vídeos e Tutoriais em Destaque
        </h2>
        <div className={styles.videoGrid}>
          {videos.map((vid) => (
            <article key={vid.id} className={styles.videoCard}>
              <div className={styles.thumbnailPlaceholder} aria-hidden="true">
                <span>{vid.emoji}</span>
                <button type="button" className={styles.playButton} tabIndex={-1}>
                  ▶
                </button>
              </div>
              <div className={styles.videoContent}>
                <h3 className={styles.videoTitle}>{vid.title}</h3>
                <div className={styles.videoMeta}>
                  <span>{vid.views}</span>
                  <span>{vid.duration}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Speaking Events */}
      <section aria-labelledby="events-section-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <h2 id="events-section-title" className="title" style={{ fontSize: "2rem", marginBottom: "2rem" }}>
          Palestras e Eventos
        </h2>
        <div className={styles.eventList}>
          {events.map((evt) => (
            <div key={evt.title} className={styles.eventRow}>
              <div className={styles.eventDetails}>
                <div className={styles.eventMeta}>
                  <span>📅 {evt.date}</span>
                  <span>&bull;</span>
                  <span>🏆 {evt.event}</span>
                </div>
                <h3 className={styles.eventTitle}>{evt.title}</h3>
                <span className={styles.eventLocation}>{evt.location}</span>
              </div>
              <button className="btn-secondary" style={{ fontSize: "0.85rem", padding: "0.5rem 1rem" }}>
                Ver Detalhes
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Press & Interviews */}
      <section aria-labelledby="press-section-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <h2 id="press-section-title" className="title" style={{ fontSize: "2rem", marginBottom: "2rem" }}>
          Matérias e Entrevistas
        </h2>
        <div className="grid-cols-1-2-3">
          {articles.map((art) => (
            <article
              key={art.title}
              className="glow-card"
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", color: "var(--accent-secondary)" }}>
                <strong>📻 {art.source}</strong>
                <span>{art.date}</span>
              </div>
              <h3 style={{ fontSize: "1.25rem", margin: 0 }}>{art.title}</h3>
              <p style={{ fontSize: "0.95rem", color: "var(--text-secondary)", margin: 0 }}>{art.desc}</p>
              <a
                href={art.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
                style={{ marginTop: "auto", alignSelf: "flex-start", fontSize: "0.85rem", padding: "0.4rem 0.8rem" }}
              >
                Ler Matéria
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Media Kit download */}
      <section aria-labelledby="mediakit-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <div className={styles.mediaKitCard}>
          <div className={styles.mediaKitInfo}>
            <span style={{ color: "var(--accent-primary)", fontWeight: "800", textTransform: "uppercase" }}>
              Área de Imprensa
            </span>
            <h2 id="mediakit-title" className={styles.mediaKitTitle}>
              Media Kit Completo
            </h2>
            <p className={styles.mediaKitDesc}>
              Precisa de informações para reportagens, fotos em alta resolução para divulgação, estatísticas das redes
              sociais atualizadas ou perfil biográfico completo? Baixe o Media Kit.
            </p>
          </div>
          {/* Using a mock link representation */}
          <button className="btn-primary" style={{ flexShrink: 0 }}>
            📥 Baixar Media Kit (PDF)
          </button>
        </div>
      </section>

      {/* CTA section */}
      <section style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem", marginBottom: "2rem" }}>
        <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "1rem", alignItems: "center" }}>
          <h2>Deseja me convidar para um evento ou entrevista?</h2>
          <p style={{ maxWidth: "600px", color: "var(--text-secondary)" }}>
            Estou disponível para palestras, painéis corporativos, entrevistas e podcasts. Entre em contato para
            detalharmos o cronograma!
          </p>
          <Link href="/contato" className="btn-primary" style={{ marginTop: "1rem" }}>
            Falar Comigo
          </Link>
        </div>
      </section>
    </div>
  );
}
