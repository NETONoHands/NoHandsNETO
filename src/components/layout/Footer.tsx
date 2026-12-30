"use client";

import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: "YouTube",
      url: "https://www.youtube.com/@NoHandsNETO",
      label: "Acessar o canal do YouTube",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>
      ),
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/nohandsneto/",
      label: "Acessar o Instagram",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A4.5 4.5 0 1 1 12 16.5 4.5 4.5 0 0 1 12 7.5Zm0 2A2.5 2.5 0 1 0 12 14.5 2.5 2.5 0 0 0 12 9.5ZM17.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" /></svg>
      ),
    },
    {
      name: "TikTok",
      url: "https://www.tiktok.com/@onohandsneto",
      label: "Acessar o TikTok",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.7 2c.3 2.5 1.7 4.2 4.3 4.5v3.2a8.5 8.5 0 0 1-4.3-1.2v7.1a6.4 6.4 0 1 1-5.5-6.3v3.3a3.2 3.2 0 1 0 2.3 3V2h3.2Z" /></svg>
      ),
    },
    {
      name: "Twitch",
      url: "https://www.twitch.tv/nohandsneto",
      label: "Acompanhar as lives na Twitch",
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 2 1 7v13h5v2h3l2-2h4l6-6V2H4Zm15 12-3 3h-5l-2 2v-2H6V4h13v10ZM12 7h2v5h-2V7Zm5 0h2v5h-2V7Z" /></svg>
      ),
    },
  ];

  return (
    <footer className={styles.footer} aria-label="Rodapé do site">
      <div className={styles.container}>
        {/* Brand column */}
        <div className={styles.brandCol}>
          <div className={styles.logo}>
            <span>NoHands</span>
            <span className={styles.logoGlow}>NETO</span>
          </div>
          <p className={styles.tagline}>
            Desenvolvedor, criador de conteúdo e streamer. Jogo com a boca, crio com a cabeça.
          </p>
          <ul className={styles.socialList} aria-label="Links para redes sociais">
            {socialLinks.map((social) => (
              <li key={social.name}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialIconLink}
                  aria-label={social.label}
                >
                  <span aria-hidden="true">{social.icon}</span>
                  <span className="sr-only">{social.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Sitemap links */}
        <div className={styles.linksCol}>
          <h2 className={styles.title}>Navegação</h2>
          <ul className={styles.linkList}>
            <li className={styles.linkItem}>
              <Link href="/">Início</Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/quem">Quem?</Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/servicos">O que faço</Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/portfolio">Portfólio</Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/conteudo">Conteúdo</Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/contato">Contato</Link>
            </li>
          </ul>
        </div>

        {/* Resources & initiatives */}
        <div className={styles.linksCol}>
          <h2 className={styles.title}>Iniciativas</h2>
          <ul className={styles.linkList}>
            <li className={styles.linkItem}>
              <a href="https://ablegamers.org.br" target="_blank" rel="noopener noreferrer">
                Able Gamers Brasil
              </a>
            </li>
            <li className={styles.linkItem}>
              <span>#QuebraDev</span>
            </li>
            <li className={styles.linkItem}>
              <a href="https://gameaccessibilityguidelines.com" target="_blank" rel="noopener noreferrer">
                Game Accessibility Guidelines
              </a>
            </li>
            <li className={styles.linkItem}>
              <a href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noopener noreferrer">
                Diretrizes WCAG W3C
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright/Disclaimers */}
      <div className={styles.bottomBar}>
        <p>&copy; {currentYear} NoHandsNETO. Todos os direitos reservados.</p>
        <p>
          Feito com carinho e foco em <strong>Acessibilidade Web (WCAG)</strong>.
        </p>
      </div>
    </footer>
  );
}
