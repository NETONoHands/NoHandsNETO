"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLiveStatus, LiveStatus } from "../../services/api";
import styles from "./Header.module.css";

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [liveInfo, setLiveInfo] = useState<LiveStatus>({ isLive: false });

  // Fetch live status on mount
  useEffect(() => {
    getLiveStatus()
      .then((status) => setLiveInfo(status))
      .catch((error) => console.error("Erro ao verificar status da live no cabeçalho:", error));
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "O que faço", path: "/servicos" },
    { name: "Quem?", path: "/quem" },
    { name: "Conteúdo", path: "/conteudo" },
    { name: "Portfólio", path: "/portfolio" },
    { name: "Contato", path: "/contato" },
  ];

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={styles.header}>
        <div className={styles.container}>
          {/* Logo */}
          <Link href="/" className={styles.logoLink} onClick={closeMenu} aria-label="NoHandsNETO - Ir para a Home">
            <span className={styles.fullLogo}>
              NoHands
              <span className={styles.logoGlow}>NETO</span>
            </span>

            <span className={`${styles.shortLogo} ${styles.logoGlow}`}>NHN</span>
            
          </Link>

          {/* Desktop Navigation */}
          <nav className={styles.nav} aria-label="Navegação Principal">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`${styles.navLink} ${isActive ? styles.activeLink : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Live indicator if active */}
            {liveInfo.isLive && liveInfo.liveUrl && (
              <a
                href={liveInfo.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.liveBadge} ${liveInfo.isLive ? styles.liveBadgeAnimated : ""}`}
                title={`Ao Vivo: ${liveInfo.title} - ${liveInfo.game}`}
                aria-label={`Canal ao vivo na ${liveInfo.platform} agora: ${liveInfo.title}`}
              >
                <span className={`${styles.liveDot} ${liveInfo.isLive ? styles.liveDotAnimated : ""}`} />
                <span>Ao Vivo</span>
                {liveInfo.title && <span style={{ marginLeft: "0.5rem", fontWeight: "normal", display: "block" }}>{liveInfo.title}</span>}
                {liveInfo.game && <span style={{ marginLeft: "0.5rem", opacity: 0.8, fontSize: "0.7em" }}>({liveInfo.game})</span>}
              </a>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`${styles.mobileMenuBtn} ${menuOpen ? styles.open : ""}`}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
          >
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
            <span className={styles.hamburgerLine} />
          </button>

          {/* Mobile Navigation Panel */}
          <nav
            id="mobile-navigation"
            className={`${styles.mobileNavPanel} ${menuOpen ? styles.mobileNavPanelOpen : ""}`}
            aria-label="Navegação Mobile"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`${styles.navLink} ${isActive ? styles.activeLink : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {link.name}
                </Link>
              );
            })}

            {liveInfo.isLive && liveInfo.liveUrl && (
              <a
                href={liveInfo.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.liveBadge}
                style={{ alignSelf: "flex-start", marginTop: "1rem" }}
                onClick={closeMenu}
              >
                <span className={styles.liveDot} />
                <span>Ao Vivo</span>
              </a>
            )}
          </nav>
        </div>
      </header>

      {/* Dimmed Overlay when Mobile Menu is open */}
      {menuOpen && <div className={styles.overlay} onClick={closeMenu} aria-hidden="true" />}
    </>
  );
}
