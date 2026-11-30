import Link from "next/link";
import type { Article } from "../../services/api";
import styles from "./ArticleCard.module.css";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className={`glow-card ${styles.card}`}>
      <div className={styles.meta}>
        <strong>{article.source}</strong>
        <span>{article.date}</span>
      </div>
      <h3>{article.title}</h3>
      <p>{article.summary}</p>
      <div className={styles.actions}>
        <a href={article.externalUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          Ler matéria original<span className="sr-only">: {article.title} (abre em nova aba)</span>
        </a>
        {article.hasInternalDetail && article.internalSlug && (
          <Link href={`/conteudo/materias/${encodeURIComponent(article.internalSlug)}`} className="btn-secondary">
            Ver bastidores<span className="sr-only">: {article.title}</span>
          </Link>
        )}
      </div>
    </article>
  );
}
