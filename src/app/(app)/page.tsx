"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LiveStatus, Project, getLiveStatus, getProjects } from "@/services/api";
import AgendaLives from "@/components/ui/AgendaLives";
import Accordion from "@/components/ui/Accordion";
import ProjectCard from "@/components/ui/ProjectCard";
import { LivePlayerSkeleton, ProjectCardSkeleton } from "@/components/ui/Skeletons";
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
  const [featuredProjects, setFeaturedProjects] = useState<Project[] | null>(null);
  const [projectsError, setProjectsError] = useState(false);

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

  const videoId = liveInfo?.platform === "YouTube" ? youtubeVideoId(liveInfo.liveUrl) : null;

  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroGlow} aria-hidden="true" />
        <Image
          src="/assets/hero-manuel-ablegamers.webp"
          alt="Manuel com headset, moletom preto e QuadStick na boca"
          fill
          priority
          sizes="100vw"
          className={styles.heroImage}
        />
        <div className={styles.heroShade} aria-hidden="true" />
        <div className={`${styles.heroContent} container`}>
          <span className={styles.heroEyebrow}>NoHandsNETO</span>
          <h1 id="hero-title" className={styles.heroTitle}>
            Jogo com a boca. Crio com a cabeça.
          </h1>
          <div className={styles.heroActions}>
            <Link href="/servicos" className="btn-primary">O que eu faço</Link>
            <Link href="/conteudo" className="btn-secondary">Live todo dia 18h–21h</Link>
            <a href="https://apoia.se/nohandsneto" target="_blank" rel="noopener noreferrer" className="btn-secondary">
              Apoia-se
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="home-lives-title">
        <div className="container">
          <h2 id="home-lives-title" className={styles.sectionTitle}>Agenda &amp; Transmissões</h2>
          {liveError ? (
            <>
              <p role="status">Não foi possível verificar o status das lives. Confira a agenda ou visite o canal.</p>
              <AgendaLives />
              <div className={styles.liveAlert}>
                <a href="https://www.twitch.tv/nohandsneto" target="_blank" rel="noopener noreferrer" className="btn-secondary">Visitar canal na Twitch</a>
              </div>
            </>
          ) : !liveInfo ? (
            <div role="status">
              <span className="sr-only">Verificando o status da transmissão...</span>
              <LivePlayerSkeleton />
            </div>
          ) : liveInfo.isLive ? (
            <div className={styles.livePanel}>
              <span className={styles.liveBadge}>AO VIVO</span>
              <div className={styles.playerWrap}>
                {liveInfo.platform === "Twitch" && embedHost && (
                  <iframe src={`https://player.twitch.tv/?channel=nohandsneto&parent=${encodeURIComponent(embedHost)}&autoplay=true&muted=true`} allowFullScreen title="Twitch Stream" />
                )}
                {liveInfo.platform === "YouTube" && videoId && (
                  <iframe src={`https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&mute=1`} allowFullScreen title="YouTube Stream" />
                )}
                {liveInfo.platform === "YouTube" && !videoId && (
                  <p>Não foi possível carregar o player. <a href="https://www.youtube.com/@NoHandsNETO">Visite o canal no YouTube.</a></p>
                )}
              </div>
              {liveInfo.title && <h3>{liveInfo.title}</h3>}
            </div>
          ) : (
            <>
              <AgendaLives />
              <div className={styles.liveAlert}>
                <p>Todo dia, das 18:00 às 21:00 (horário de Brasília).</p>
                <a href="https://www.twitch.tv/nohandsneto" target="_blank" rel="noopener noreferrer" className="btn-secondary">Acompanhar na Twitch</a>
              </div>
            </>
          )}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="home-services-title">
        <div className="container">
          <h2 id="home-services-title" className={styles.sectionTitle}>O que eu faço</h2>
          <div className={styles.servicesGrid}>
            <article className={styles.serviceCard}>
              <h3>Setups &amp; Streamer.bot</h3>
              <p>Configuração de OBS Studio e Streamer.bot para streamers.</p>
              <div className={styles.cardActions}>
                <Link href="/portfolio" className="btn-secondary">Ver exemplos</Link>
                <Link href="/contato" className="btn-primary">Conversar</Link>
              </div>
            </article>
            <article className={styles.serviceCard}>
              <h3>Inglês sem gramática travada</h3>
              <p>Correções de questões de vestibular e ENEM e dicas práticas de inglês.</p>
              <div className={styles.cardActions}>
                <Link href="/conteudo" className="btn-secondary">Ver correções e dicas</Link>
                <Link href="/contato" className="btn-primary">Pedir ajuda</Link>
              </div>
            </article>
            <article className={styles.serviceCard}>
              <h3>Dev &amp; Automações</h3>
              <p>Desenvolvimento web e automações.</p>
              <div className={styles.cardActions}>
                <Link href="/portfolio" className="btn-secondary">Ver portfólio</Link>
                <Link href="/contato" className="btn-primary">Mandar uma ideia</Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="home-projects-title">
        <div className="container">
          <h2 id="home-projects-title" className={styles.sectionTitle}>Projetos em Destaque</h2>
          {projectsError ? (
            <p role="status">Não foi possível carregar os projetos em destaque.</p>
          ) : !featuredProjects ? (
            <div role="status" aria-label="Carregando projetos em destaque" className="grid-cols-1-2-3">
              {[0, 1, 2].map((item) => <ProjectCardSkeleton key={item} />)}
            </div>
          ) : (
            <div className="grid-cols-1-2-3">
              {featuredProjects.map((project) => <ProjectCard key={project.id} project={project} />)}
            </div>
          )}
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionAlt}`} aria-labelledby="home-partnerships-title">
        <div className="container">
          <h2 id="home-partnerships-title" className={styles.sectionTitle}>Parcerias e causas</h2>
          <div className={styles.advocacyGrid}>
            <article className={`${styles.partnerBanner} ${styles.partnerAble}`}>
              <h3>Able Gamers Brasil</h3>
              <p>Sou membro e voluntário da Able Gamers Brasil.</p>
              <a
                href="https://www.youtube.com/watch?v=kVckrCu6bnM"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Veja os controles adaptados em ação
              </a>
            </article>
            <article className={`${styles.partnerBanner} ${styles.partnerAcer}`}>
              <h3>Acer — Predator Brasil</h3>
              <p>Parceria e ações com a Acer/Predator Brasil.</p>
              <a
                href="https://www.youtube.com/playlist?list=PLUOPZQCg07vb90BK40XCJuUqRbsRwTSLS"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Veja a ação Predator Brasil
              </a>
            </article>
            <article className={`${styles.partnerBanner} ${styles.partnerQuebra}`}>
              <h3>#QuebraDev</h3>
              <p>Minha hashtag pessoal: quebradinho developer.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="home-support-title">
        <div className="container">
          <div className={styles.apoiaBanner}>
            <span className={styles.supportLabel}>Apoia-se</span>
            <h2 id="home-support-title">Apoie meu trabalho e minha rotina</h2>
            <p>Quem apoia mensalmente ajuda a financiar meu trabalho. Eu trabalho para oferecer mais a quem apoia.</p>
            <a href="https://apoia.se/nohandsneto" target="_blank" rel="noopener noreferrer" className="btn-primary">
              Apoiar no Apoia-se
            </a>
          </div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="home-content-title">
        <div className="container">
          <h2 id="home-content-title" className={styles.sectionTitle}>Últimos Conteúdos</h2>
          <div className={styles.accordionWrap}>
            <Accordion />
          </div>
        </div>
      </section>
    </div>
  );
}
