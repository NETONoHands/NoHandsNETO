"use client";

import React from "react";
import EmConstrucao from "./EmConstrucao";
import styles from "./AgendaLives.module.css";

export default function AgendaLives() {
  return (
    <section className={styles.container} aria-labelledby="schedule-heading">
      <h2 id="schedule-heading" className={styles.title}>Agenda de Lives</h2>
      <p className={styles.schedule}>Live todo dia, das 18h às 21h (horário de Brasília)</p>
      <div className={styles.channelLinks}>
        <a
          href="https://www.youtube.com/@NoHandsNETO"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          YouTube
        </a>
        <a
          href="https://www.twitch.tv/nohandsneto"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          Twitch
        </a>
      </div>
      <EmConstrucao
        title="Grade detalhada em construção"
        text="Fofão e Venelope estão supervisionando a obra. A programação permanente é todo dia, das 18h às 21h."
      />
    </section>
  );
}
