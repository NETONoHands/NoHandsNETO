"use client";

import React from "react";
import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { name: "Twitch", url: "https://twitch.tv/NoHandsNETO", label: "Acompanhe minhas lives na Twitch", icon: "🎮" },
    { name: "YouTube", url: "https://youtube.com/@NoHandsNETO", label: "Inscreva-se no meu canal do YouTube", icon: "📺" },
    { name: "GitHub", url: "https://github.com/nohandsneto", label: "Acesse meus repositórios no GitHub", icon: "💻" },
    { name: "Twitter/X", url: "https://twitter.com/nohandsneto", label: "Siga-me no Twitter/X", icon: "🐦" },
    { name: "Instagram", url: "https://instagram.com/nohandsneto", label: "Siga-me no Instagram", icon: "📸" },
    { name: "LinkedIn", url: "https://linkedin.com/in/nohandsneto", label: "Conecte-se comigo no LinkedIn", icon: "👔" },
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
            Desenvolvedor de software, criador de conteúdo e embaixador da acessibilidade nos jogos.
            Programando e jogando sem usar as mãos através de tecnologia assistiva.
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
              <Link href="/">Home</Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/servicos">Serviços &amp; Consultoria</Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/quem">Quem?</Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/conteudo">Conteúdo</Link>
            </li>
            <li className={styles.linkItem}>
              <Link href="/portfolio">Portfólio</Link>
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
              <a href="https://quebradev.com.br" target="_blank" rel="noopener noreferrer">
                Coletivo QuebraDev
              </a>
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
