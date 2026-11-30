import Link from "next/link";
import styles from "./status.module.css";

export default function NotFound() {
  return (
    <div className={styles.container}>
      <h1><span className={styles.accent}>404</span> | Página não encontrada no Hub NoHandsNETO</h1>
      <p>Esta página não existe ou foi movida. Você pode voltar à Home ou conhecer os serviços disponíveis.</p>
      <div className={styles.actions}>
        <Link href="/" className="btn-primary">Voltar à Home</Link>
        <Link href="/servicos" className="btn-secondary">Conhecer Serviços</Link>
      </div>
    </div>
  );
}
