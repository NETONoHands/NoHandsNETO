"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LiveStatus, Project, getLiveStatus, getProjects } from "../services/api";
import { whatsappLink } from "../services/contact";
import Slider from "../components/ui/Slider";
import AgendaLives from "../components/ui/AgendaLives";
import Accordion from "../components/ui/Accordion";
import ProjectCard from "../components/ui/ProjectCard";
import { LivePlayerSkeleton, ProjectCardSkeleton } from "../components/ui/Skeletons";
import styles from "./page.module.css";

function youtubeVideoId(liveUrl?: string): string | null {
  if (!liveUrl) return null;
  try {
    const url = new URL(liveUrl);
    if (url.hostname !== "youtube.com" && url.hostname !== "www.youtube.com") return null;
    return url.searchParams.get("v");
  } catch (error) {
    console.error("URL da live do YouTube inválida:", error);
    return null;
  }
}

export default function Home() {
  const [liveInfo, setLiveInfo] = useState<LiveStatus | null>(null);
  const [embedHost, setEmbedHost] = useState("");
  const [liveError, setLiveError] = useState(false);

  useEffect(() => {
    let active = true;
    const fetchStatus = async () => {
      try {
        const status = await getLiveStatus();
        if (active) {
          setLiveInfo(status);
          setEmbedHost(window.location.hostname);
          setLiveError(false);
        }
      } catch (error) {
        console.error("Erro ao verificar status da live:", error);
        if (active) {
          setLiveInfo(null);
          setLiveError(true);
        }
      }
    };
    fetchStatus();

    const interval = setInterval(fetchStatus, 60000);
    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  const [featuredProjects, setFeaturedProjects] = useState<Project[] | null>(null);
  const [projectsError, setProjectsError] = useState(false);
  const videoId = liveInfo?.platform === "YouTube" ? youtubeVideoId(liveInfo.liveUrl) : null;

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const allProjects = await getProjects();
        setFeaturedProjects(allProjects.slice(0, 3));
      } catch (error) {
        console.error("Erro ao carregar projetos em destaque:", error);
        setProjectsError(true);
      }
    };
    fetchProjects();
  }, []);

  return (
    <div className={styles.home}>
      {/* Hidden main heading for SEO & Screen readers */}
      <h1 className="sr-only">
        NoHandsNETO - Hub de Tecnologia, Lives e Acessibilidade nos Games
      </h1>

      <div className={styles.hero}>
        <Slider />
        <p className={styles.heroOverlay}>
          Tecnologia, Acessibilidade e Conteúdo Sem Barreiras
        </p>
      </div>

      {/* Lives & Agenda Section */}
      <section className={styles.section} aria-labelledby="home-lives-title">
        <div className="container">
          <h2 id="home-lives-title" className={styles.sectionTitle}>
            Agenda & Transmissões
          </h2>

          {liveError ? (
            <>
              <p role="status">Não foi possível verificar o status das lives. Confira a agenda ou visite o canal para saber se há transmissão.</p>
              <AgendaLives />
              <div className={styles.liveAlert}>
                <a href="https://twitch.tv/NoHandsNETO" target="_blank" rel="noopener noreferrer" className="btn-secondary">Visitar canal na Twitch</a>
              </div>
            </>
          ) : !liveInfo ? (
            <div role="status">
              <span className="sr-only">Verificando o status da transmissão...</span>
              <LivePlayerSkeleton />
            </div>
          ) : liveInfo.isLive ? (
            <div
              style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
            >
              <span className={styles.liveBadge}>● AO VIVO AGORA</span>
              <div
                style={{
                  width: "100%",
                  aspectRatio: "16/9",
                  background: "#000",
                  overflow: "hidden",
                  borderRadius: "8px",
                }}
              >
                {liveInfo.platform === "Twitch" && embedHost && (
                  <iframe
                    src={`https://player.twitch.tv/?channel=nohandsneto&parent=${encodeURIComponent(embedHost)}&autoplay=true&muted=true`}
                    height="100%"
                    width="100%"
                    allowFullScreen
                    title="Twitch Stream"
                    style={{ border: "none" }}
                  ></iframe>
                )}
                {liveInfo.platform === "YouTube" && videoId && (
                  <iframe
                    src={`https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&mute=1`}
                    height="100%"
                    width="100%"
                    allowFullScreen
                    title="YouTube Stream"
                    style={{ border: "none" }}
                  ></iframe>
                )}
                {liveInfo.platform === "YouTube" && !videoId && (
                  <p>Não foi possível carregar o player. <a href="https://youtube.com/@NoHandsNETO">Visite o canal no YouTube.</a></p>
                )}
                {!liveInfo.platform && (
                  <p>Não foi possível identificar a plataforma da transmissão.</p>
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
                  {liveInfo.platform === "Twitch" && embedHost && (
                    <iframe
                      id="twitch-chat-embed"
                      src={`https://www.twitch.tv/embed/nohandsneto/chat?parent=${encodeURIComponent(embedHost)}`}
                      height="100%"
                      width="100%"
                      allowFullScreen
                      title="Twitch Chat"
                      style={{ border: "none" }}
                    ></iframe>
                  )}

                  {liveInfo.platform === "YouTube" && videoId && embedHost && (
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/live_chat?v=${encodeURIComponent(videoId)}&embed_domain=${encodeURIComponent(embedHost)}`}
                      allowFullScreen
                      title="YouTube Chat"
                      style={{ border: "none" }}
                    ></iframe>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <>
              <AgendaLives />
              <div className={styles.liveAlert}>
                <p>Não perca a próxima live: siga o canal e ative as notificações na Twitch.</p>
                <a href="https://twitch.tv/NoHandsNETO" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                  Ativar alertas na Twitch
                </a>
              </div>
            </>
          )}
        </div>
      </section>

      <section
        className={`${styles.section} ${styles.sectionAlt}`}
        aria-labelledby="home-services-title"
      >
        <div className="container">
          <h2 id="home-services-title" className={styles.sectionTitle}>
            Serviços
          </h2>
          <div className={styles.servicesGrid}>
            <article className={styles.serviceCard}>
              <span className={styles.serviceBadge}>A partir de R$ 100</span>
              <h3>Setups &amp; Streamer.bot</h3>
              <p>Otimização de OBS, filtros de áudio (Equalizer APO/Reaper) e C# Actions no Streamer.bot. Pacotes a partir de R$ 100.</p>
              <a href={whatsappLink("Olá! Gostaria de solicitar um setup de stream.")} className="btn-secondary" target="_blank" rel="noopener noreferrer">Solicitar Setup</a>
            </article>
            <article className={styles.serviceCard}>
              <span className={styles.serviceBadge}>Aulas particulares</span>
              <h3>Aulas Particulares de Inglês</h3>
              <p>Inglês prático focado em TI, games, filmes e músicas. Sem gramática travada.</p>
              <a href={whatsappLink("Olá! Gostaria de agendar uma aula experimental de inglês.")} className="btn-secondary" target="_blank" rel="noopener noreferrer">Agendar Aula Experimental</a>
            </article>
            <article className={styles.serviceCard}>
              <span className={styles.serviceBadge}>Sob medida</span>
              <h3>Dev Full-Stack &amp; Automações</h3>
              <p>Desenvolvimento de Landing Pages, sites acessíveis e automações em JS/Python sob medida.</p>
              <a href={whatsappLink("Olá! Gostaria de um orçamento para um projeto de desenvolvimento ou automação.")} className="btn-secondary" target="_blank" rel="noopener noreferrer">Orçamento de Projeto</a>
            </article>
          </div>
          <div className={styles.servicesLink}><Link href="/servicos" className="btn-primary">Ver preços e serviços</Link></div>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className={styles.section} aria-labelledby="home-projects-title">
        <div className="container">
          <h2 id="home-projects-title" className={styles.sectionTitle}>
            Projetos em Destaque
          </h2>
          {projectsError ? (
            <p role="status">Não foi possível carregar os projetos em destaque.</p>
          ) : !featuredProjects ? (
            <div role="status" aria-label="Carregando projetos em destaque" className="grid-cols-1-2-3">
              <span className="sr-only">Carregando projetos em destaque...</span>
              {[0, 1, 2].map((item) => <ProjectCardSkeleton key={item} />)}
            </div>
          ) : (
            <div className="grid-cols-1-2-3">
              {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          )}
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
          <div className={styles.apoiaBanner}>
            <span className={styles.serviceBadge}>Financiamento coletivo</span>
            <h3>Apoie a Criação de Conteúdo PcD e Acessibilidade</h3>
            <p>Ajude a manter as transmissões, o desenvolvimento de ferramentas open-source e a causa da inclusão nos games.</p>
            <a href="https://apoia.se/nohandsneto" target="_blank" rel="noopener noreferrer" className="btn-primary">Apoiar no Apoia.se</a>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="home-content-title">
        <div className="container">
          <h2 id="home-content-title" className={styles.sectionTitle}>Últimos Conteúdos</h2>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <Accordion />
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
