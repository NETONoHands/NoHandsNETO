"use client";

import React from "react";
import { useAccessibility } from "./AccessibilityProvider";
import styles from "./AccessibilityToolbar.module.css";

export default function AccessibilityToolbar() {
  const {
    highContrast,
    toggleHighContrast,
    textScale,
    increaseText,
    decreaseText,
    resetText,
    reducedMotion,
    toggleReducedMotion,
  } = useAccessibility();

  return (
    <section className={styles.toolbar} aria-label="Opções de Acessibilidade">
      <div className={styles.container}>
        <span className={styles.intro} id="accessibility-toolbar-desc">
          Ferramentas de Acessibilidade:
        </span>
        <div className={styles.controls} role="toolbar" aria-describedby="accessibility-toolbar-desc">
          {/* Contrast Controls */}
          <button
            className={`${styles.btn} ${highContrast ? styles.active : ""}`}
            onClick={toggleHighContrast}
            aria-pressed={highContrast}
            title={highContrast ? "Desativar Alto Contraste" : "Ativar Alto Contraste"}
          >
            <span>🌓 Alt Contraste</span>
          </button>

          {/* Text Size Controls */}
          <div style={{ display: "flex", gap: "2px" }} role="group" aria-label="Ajuste do tamanho do texto">
            <button
              className={styles.btn}
              onClick={decreaseText}
              title="Diminuir tamanho do texto"
              aria-label="Diminuir texto"
            >
              <span>A-</span>
            </button>
            <button
              className={styles.btn}
              onClick={resetText}
              title="Resetar tamanho do texto para padrão"
              aria-label={`Resetar texto (Tamanho atual: ${Math.round(textScale * 100)}%)`}
            >
              <span>A ({Math.round(textScale * 100)}%)</span>
            </button>
            <button
              className={styles.btn}
              onClick={increaseText}
              title="Aumentar tamanho do texto"
              aria-label="Aumentar texto"
            >
              <span>A+</span>
            </button>
          </div>

          {/* Motion Controls */}
          <button
            className={`${styles.btn} ${reducedMotion ? styles.active : ""}`}
            onClick={toggleReducedMotion}
            aria-pressed={reducedMotion}
            title={reducedMotion ? "Reativar Animações" : "Reduzir Movimentos / Animações"}
          >
            <span>🌀 {reducedMotion ? "Animações Reduzidas" : "Reduzir Movimento"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
