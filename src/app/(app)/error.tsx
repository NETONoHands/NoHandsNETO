"use client";

import { useEffect } from "react";
import styles from "./status.module.css";

export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error("Erro ao carregar a seção:", error);
  }, [error]);

  return (
    <div className={styles.container} role="alert">
      <h2>Não foi possível carregar esta seção</h2>
      <p>Ocorreu uma falha temporária. Tente novamente em instantes.</p>
      <button type="button" className="btn-primary" onClick={reset}>Tentar Novamente</button>
    </div>
  );
}
