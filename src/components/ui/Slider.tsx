"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAccessibility } from "../layout/AccessibilityProvider";
import styles from "./Slider.module.css";

interface SlideData {
  id: number;
  category: string;
  title: string;
  description: string;
  linkLabel: string;
  linkUrl: string;
  bgGradient: string; // Background color gradient fallback
  bgImage?: string;
  detailImage?: string;
}

const SLIDES_DATA: SlideData[] = [
  {
    id: 1,
    category: "Transmissões Ao Vivo",
    title: "Gameplay & Live Coding",
    description: "Acompanhe lives semanais de desenvolvimento, aprendendo Next.js/TypeScript e gameplays competitivas criminosas com a boca!",
    linkLabel: "Ver agenda de lives",
    linkUrl: "/conteudo",
    bgGradient: "linear-gradient(135deg, #1b0c33 0%, #05060a 100%)",
    bgImage: "/assets/slider/bgSlide01.png",
    detailImage: "/assets/slider/detailSlide01.png",
  },
  {
    id: 2,
    category: "Desenvolvimento PcD",
    title: "Código sem Limites",
    description: "Programando utilizando um quadStick (controle para PcDs com sensores de pressão) e comandos de voz (speech to text). Veja onde essa jornada de #QuebraDEV nos leva!",
    linkLabel: "Conhecer meu Portifólio",
    linkUrl: "/portfolio",
    bgGradient: "linear-gradient(135deg, #072a3a 0%, #05060a 100%)",
    bgImage: "/assets/slider/bgSlide02.png",
    detailImage: "/assets/slider/detailSlide02.png",
  },
  {
    id: 3,
    category: "Necessidades e Dignidade",
    title: "Conhece o meu Apoia-se?",
    description: "Apoia-se é uma plataforma de financiamento coletivo que permite que eu mantenha meus banhos e cuidados básicos. É a campanha que mantém minha dignidade. Quer ajudar?",
    linkLabel: "Apoiar agora",
    linkUrl: "https://apoia.se/nohandsneto",
    bgGradient: "linear-gradient(135deg, #2b0b1a 0%, #05060a 100%)",
    bgImage: "/assets/slider/bgSlide03.png",
    detailImage: "/assets/slider/detailSlide03.png",
  },
  {
    id: 4,
    category: "Inclusão nos Games",
    title: "Able Gamers Brasil",
    description: "Combatendo o isolamento social de pessoas com deficiência física através dos videogames. Ensinando estúdios e DEVs a incluir acessibilidade. Conheça nosso trabalho.",
    linkLabel: "Ver nossa atuação",
    linkUrl: "/quem#ablegamers",
    bgGradient: "linear-gradient(135deg, #0b221d 0%, #05060a 100%)",
    bgImage: "/assets/slider/bgSlide04.png",
    detailImage: "/assets/slider/detailSlide04.png",
  },
  /*{
    id: 5,
    category: "Coletivos & Comunidade",
    title: "QuebraDev nas Margens",
    description: "Levando tecnologia de ponta e debates de acessibilidade para as periferias urbanas. Democratizando o desenvolvimento de software.",
    linkLabel: "Saiba mais",
    linkUrl: "/quem#quebradev",
    bgGradient: "linear-gradient(135deg, #1e1b0c 0%, #05060a 100%)",
    bgImage: "/assets/slider/bgSlide05.png",
    detailImage: "/assets/slider/detailSlide05.png",
  },*/
];

export default function Slider() {
  const { reducedMotion } = useAccessibility();
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFocusedOrHovered, setIsFocusedOrHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const sliderRef = useRef<HTMLDivElement>(null);

  const length = SLIDES_DATA.length;

  const nextSlide = useCallback(() => {
    setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
  }, [length]);

  const prevSlide = useCallback(() => {
    setCurrent((prev) => (prev === 0 ? length - 1 : prev - 1));
  }, [length]);

  // Autoplay Logic
  useEffect(() => {
    // If reducedMotion is true or isFocusedOrHovered, do not run autoplay
    if (!isPlaying || reducedMotion || isFocusedOrHovered) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 5000); // 5s slide duration

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, reducedMotion, isFocusedOrHovered, nextSlide]);

  // Keyboard navigation inside slider container
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  };

  const handleMouseEnter = () => setIsFocusedOrHovered(true);
  const handleMouseLeave = () => setIsFocusedOrHovered(false);
  const handleFocus = () => setIsFocusedOrHovered(true);
  const handleBlur = () => setIsFocusedOrHovered(false);

  return (
    <section
      ref={sliderRef}
      className={styles.slider}
      onKeyDown={handleKeyDown}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      aria-roledescription="carrossel"
      aria-label="Destaques NoHandsNETO"
      tabIndex={0} // Focusable to allow arrow key control
    >
      {/* Navigation Buttons */}
      <button
        type="button"
        className={`${styles.navBtn} ${styles.prevBtn}`}
        onClick={prevSlide}
        aria-label="Slide anterior"
      >
        &#10094;
      </button>

      <button
        type="button"
        className={`${styles.navBtn} ${styles.nextBtn}`}
        onClick={nextSlide}
        aria-label="Próximo slide"
      >
        &#10095;
      </button>

      {/* Slide Tracks */}
      <div className={styles.slideTrack}>
        {SLIDES_DATA.map((slide, index) => {
          const isActive = index === current;
          return (
            <div
              key={slide.id}
              className={`${styles.slide} ${isActive ? styles.activeSlide : ""}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} de ${length}`}
              aria-hidden={!isActive}
            >
              {/* Fallback gradients / Imagem de Fundo adaptada */}
              <div
                className={styles.slideBg}
                style={{ backgroundImage: slide.bgGradient, opacity: slide.bgImage ? 0.3 : 1 }}
              >
                {isActive && slide.bgImage && (
                  <Image
                    src={slide.bgImage}
                    alt=""
                    fill
                    sizes="100vw"
                    loading="eager"
                    fetchPriority={index === 0 ? "high" : "auto"}
                    style={{ objectFit: "cover" }}
                  />
                )}
              </div>

              <div className={styles.contentContainer} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '2rem' }}>
                <div className={styles.contentCard}>
                  <span className={styles.category}>{slide.category}</span>
                  <h2 className={styles.title}>{slide.title}</h2>
                  <p className={styles.description}>{slide.description}</p>
                  <Link
                    href={slide.linkUrl}
                    className="btn-primary"
                    tabIndex={isActive ? 0 : -1}
                  >
                    {slide.linkLabel}
                  </Link>
                </div>

                {/* Renderização da Imagem de Detalhe */}
                {isActive && slide.detailImage && (
                  <div style={{ zIndex: 1, display: 'flex', justifyContent: 'center' }}>
                    <Image
                      src={slide.detailImage}
                      alt={`Imagem ilustrativa: ${slide.title}`}
                      width={slide.id === 3 ? 280 : 350}
                      height={350}
                      loading="eager"
                      style={{ maxHeight: "350px", maxWidth: "100%", width: "auto", objectFit: "contain" }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Play/Pause & Indicators panel */}
      <div className={styles.controlsBar}>
        <button
          className={styles.playPauseBtn}
          onClick={() => setIsPlaying(!isPlaying)}
          aria-label={isPlaying ? "Pausar rotação automática" : "Iniciar rotação automática"}
          aria-pressed={!isPlaying}
        >
          {isPlaying ? "⏸️" : "▶️"}
        </button>

        <ul className={styles.indicators} aria-label="Slides do carrossel">
          {SLIDES_DATA.map((_, index) => (
            <li key={index}>
              <button
                className={`${styles.indicatorBtn} ${index === current ? styles.activeIndicator : ""}`}
                onClick={() => setCurrent(index)}
                aria-label={`Ir para o slide ${index + 1}`}
                aria-pressed={index === current}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
