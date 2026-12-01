import React from "react";
import Link from "next/link";
import Image from "next/image";
import { connection } from "next/server";
import { getLiveStatus } from "@/services/api";
import { getArticles } from "@/services/cms";
import { getYouTubeVideos } from "@/services/youtube";
import { getInstagramPosts } from "@/services/instagram";
import AgendaLives from "@/components/ui/AgendaLives";
import ArticleCard from "@/components/ui/ArticleCard";
import styles from "./conteudo.module.css";

export const metadata = {
  title: "Conteúdo e Lives | NoHandsNETO",
  description:
    "Assista às gameplays adaptadas, lives de desenvolvimento e entrevistas do Neto (NoHandsNETO). Acesse os vídeos, palestras, agenda de streams e media kit.",
};

export default async function Conteudo() {
  await connection();
  const articles = await getArticles();
  const [liveResult, videosResult, instagramResult] = await Promise.allSettled([getLiveStatus(), getYouTubeVideos(), getInstagramPosts()]);
  if (liveResult.status === "rejected") console.error("Erro ao consultar live na página de conteúdo:", liveResult.reason);
  if (videosResult.status === "rejected") console.error("Erro ao carregar vídeos do YouTube:", videosResult.reason);
  if (instagramResult.status === "rejected") console.error("Erro ao carregar publicações do Instagram:", instagramResult.reason);
  const liveStatus = liveResult.status === "fulfilled" ? liveResult.value : null;
  const videos = videosResult.status === "fulfilled" ? videosResult.value : null;
  const instagramPosts = instagramResult.status === "fulfilled" ? instagramResult.value : null;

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
      {liveStatus?.isLive && liveStatus.liveUrl && (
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
                  Assistir Diretamente na {liveStatus.platform ?? "plataforma"}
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
        {!liveStatus && <p role="status">Não foi possível verificar o status das transmissões. Confira a agenda abaixo.</p>}
        <AgendaLives />
      </section>

      {/* Video Gallery */}
      <section aria-labelledby="videos-gallery-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <h2 id="videos-gallery-title" className="title" style={{ fontSize: "2rem", marginBottom: "2rem" }}>
          Vídeos e Tutoriais em Destaque
        </h2>
        {!videos ? (
          <p role="status">Não foi possível carregar os vídeos do YouTube agora. <a href="https://youtube.com/@NoHandsNETO" target="_blank" rel="noopener noreferrer">Visitar o canal</a>.</p>
        ) : videos.length === 0 ? (
          <p>Nenhum vídeo encontrado no canal.</p>
        ) : <div className={styles.videoGrid}>
          {videos.map((vid) => (
            <article key={vid.id} className={styles.videoCard}>
              <div className={styles.thumbnailPlaceholder} aria-hidden="true">
                <span>▶</span>
              </div>
              <div className={styles.videoContent}>
                <h3 className={styles.videoTitle}><a href={vid.url} target="_blank" rel="noopener noreferrer">{vid.title}<span className="sr-only"> (abre em nova aba)</span></a></h3>
                <div className={styles.videoMeta}>
                  <span>YouTube</span>
                  <span>{vid.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>}
      </section>

      <section aria-labelledby="instagram-title" style={{ borderTop: "1px solid var(--glass-border)", paddingTop: "4rem" }}>
        <h2 id="instagram-title" className="title" style={{ fontSize: "2rem", marginBottom: "2rem" }}>
          Publicações e Reels no Instagram
        </h2>
        {!instagramPosts ? (
          <p role="status">Não foi possível carregar as publicações do Instagram agora. <a href="https://instagram.com/nohandsneto" target="_blank" rel="noopener noreferrer">Visitar o perfil<span className="sr-only"> (abre em nova aba)</span></a>.</p>
        ) : instagramPosts.length === 0 ? (
          <p>Nenhuma publicação encontrada no Instagram.</p>
        ) : (
          <div className={styles.videoGrid}>
            {instagramPosts.map((post) => (
              <article key={post.id} className={styles.videoCard}>
                <div className={styles.thumbnailPlaceholder} aria-hidden="true">
                  {post.imageUrl ? (
                    <Image src={post.imageUrl} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" style={{ objectFit: "cover" }} />
                  ) : <span>📸</span>}
                </div>
                <div className={styles.videoContent}>
                  <h3 className={styles.videoTitle}>
                    <a href={post.url} target="_blank" rel="noopener noreferrer">
                      {post.type} no Instagram de {post.date}<span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  </h3>
                </div>
              </article>
            ))}
          </div>
        )}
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
            <ArticleCard key={art.id} article={art} />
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
