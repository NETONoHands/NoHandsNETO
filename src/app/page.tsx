"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LiveStatus, getLiveStatus, getProjects } from "../services/api";
import Slider from "../components/ui/Slider";
import AgendaLives from "../components/ui/AgendaLives";
import Accordion from "../components/ui/Accordion";
import ProjectCard from "../components/ui/ProjectCard";
import styles from "./page.module.css";

export default function Home() {
  const [liveInfo, setLiveInfo] = useState<LiveStatus | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
      const status = await getLiveStatus();
      setLiveInfo(status);
    };
    fetchStatus();

    const interval = setInterval(fetchStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const [featuredProjects, setFeaturedProjects] = useState<any[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      const allProjects = await getProjects();
      setFeaturedProjects(allProjects.slice(0, 3));
    };
    fetchProjects();
  }, []);

  return (
    <div className={styles.home}>
      {/* Hidden main heading for SEO & Screen readers */}
      <h1 className="sr-only">
        NoHandsNETO - Hub de Tecnologia, Lives e Acessibilidade nos Games
      </h1>

      {/* Hero Carousel Banner Section */}
      <Slider />

      {/* Lives & Agenda Section */}
      <section className={styles.section} aria-labelledby="home-lives-title">
        <div className="container">
          <h2 id="home-lives-title" className={styles.sectionTitle}>
            Agenda & Transmissões
          </h2>

          {liveInfo && liveInfo.isLive ? (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <div
                style={{
                  width: "100%",
                  aspectRatio: "16/9",
                  background: "#000",
                  overflow: "hidden",
                  borderRadius: "8px",
                }}
              >
                {liveInfo.platform === "Twitch" && (
                  <iframe
                    src={`https://player.twitch.tv/?channel=nohandsneto&parent=localhost&autoplay=true&muted=true`}
                    height="100%"
                    width="100%"
                    allowFullScreen
                    title="Twitch Stream"
                    style={{ border: "none" }}
                  ></iframe>
                )}
                {liveInfo.platform === "YouTube" && liveInfo.liveUrl && (
                  <iframe
                    src={`https://www.youtube.com/embed/${new URL(liveInfo.liveUrl).searchParams.get("v")}?autoplay=1&mute=0`}
                    height="100%"
                    width="100%"
                    allowFullScreen
                    title="YouTube Stream"
                    style={{
                      position: "absolute",
                      top: 0,
                      left: 0,
                      width: "100%",
                      height: "100%",
                    }}
                  ></iframe>
                )}
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                {liveInfo.title && (
                  <h3
                    style={{
                      margin: 0,
                      fontSize: "1.5rem",
                      color: "var(--text-primary)",
                    }}
                  >
                    {liveInfo.title}
                  </h3>
                )}
                {liveInfo.game && (
                  <p
                    style={{
                      margin: 0,
                      fontSize: "1rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    Categoria: {liveInfo.game}
                  </p>
                )}
                {liveInfo.platform && (
                  <p
                    style={{
                      margin: 0,
                      fontSize: "1rem",
                      color: "var(--text-secondary)",
                    }}
                  >
                    Plataforma: {liveInfo.platform}
                  </p>
                )}

                {/* Chat Embed */}
                <div
                  style={{ marginTop: "1rem", width: "100%", height: "500px" }}
                >
                  {liveInfo.platform === "Twitch" && (
                    <iframe
                      id="twitch-chat-embed"
                      src="https://www.twitch.tv/embed/nohandsneto/chat?parent=localhost"
                      height="100%"
                      width="100%"
                      allowFullScreen
                      title="Twitch Chat"
                      style={{ border: "none" }}
                    ></iframe>
                  )}

                  {liveInfo.platform === "YouTube" && liveInfo.liveUrl && (
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/live_chat?v=${new URL(liveInfo.liveUrl).searchParams.get("v")}&embed_domain=localhost`}
                      allowFullScreen
                      title="YouTube Chat"
                      style={{ border: "none" }}
                    ></iframe>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <AgendaLives />
          )}
        </div>
      </section>

      {/* Recent content accordion */}
      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="home-content-title"
      >
        <div className="container">
          <h2 id="home-content-title" className={styles.sectionTitle}>
            Últimos Conteúdos
          </h2>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <Accordion />
          </div>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className={styles.section} aria-labelledby="home-projects-title">
        <div className="container">
          <h2 id="home-projects-title" className={styles.sectionTitle}>
            Projetos em Destaque
          </h2>
          <div className="grid-cols-1-2-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "3rem" }}>
            <Link href="/portfolio" className="btn-secondary">
              Ver Todos os Projetos
            </Link>
          </div>
        </div>
      </section>

      {/* Partner Advocacy & Collectives */}
      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="home-advocacy-title"
      >
        <div className="container">
          <h2 id="home-advocacy-title" className={styles.sectionTitle}>
            Parcerias e Coletivos
          </h2>
          <div className={styles.advocacyGrid}>
            {/* Able Gamers */}
            <div
              className={`${styles.partnerBanner} ${styles.bannerAbleGamers}`}
            >
              <span className={`${styles.partnerTag} ${styles.tagAble}`}>
                Parceria Oficial
              </span>
              <h3 className={styles.partnerTitle}>Able Gamers Brasil</h3>
              <p className={styles.partnerDesc}>
                Como embaixador e voluntário, ajudo a divulgar a missão de
                combater o isolamento social de pessoas com deficiência por meio
                dos jogos. Atuamos arrecadando fundos para controles adaptados,
                realizando consultorias para estúdios de games e criando
                comunidades de jogadores inclusivos.
              </p>
              <Link
                href="/quem#ablegamers"
                className="btn-secondary"
                style={{ alignSelf: "flex-start", marginTop: "auto" }}
              >
                Conhecer Able Gamers BR
              </Link>
            </div>

            {/* QuebraDev */}
            <div
              className={`${styles.partnerBanner} ${styles.bannerQuebraDev}`}
            >
              <span className={`${styles.partnerTag} ${styles.tagQuebra}`}>
                Coletivo
              </span>
              <h3 className={styles.partnerTitle}>Coletivo QuebraDev</h3>
              <p className={styles.partnerDesc}>
                Colaboro ativamente com o QuebraDev, uma iniciativa que debate
                tecnologia, programação e sociedade diretamente das periferias.
                Nosso foco é desmistificar o desenvolvimento de software e
                debater a acessibilidade digital a partir de uma perspectiva
                social e inclusiva.
              </p>
              <Link
                href="/quem#quebradev"
                className="btn-secondary"
                style={{ alignSelf: "flex-start", marginTop: "auto" }}
              >
                Conhecer Coletivo
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className={styles.section} aria-labelledby="home-cta-title">
        <div className="container">
          <div className={styles.ctaCard}>
            <h2 id="home-cta-title" className={styles.ctaTitle}>
              Tem algum projeto em mente?
            </h2>
            <p className={styles.ctaDesc}>
              Estou sempre em busca de novos desafios no desenvolvimento
              front-end e consultorias de acessibilidade digital. Vamos
              conversar sobre como tornar sua ideia acessível e fantástica!
            </p>
            <div className={styles.ctaActions}>
              <Link href="/contato" className="btn-primary">
                Entrar em Contato
              </Link>
              <Link href="/portfolio" className="btn-secondary">
                Ver Portfólio
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
