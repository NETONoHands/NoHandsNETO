import styles from "./Skeletons.module.css";

export function ProjectCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={`${styles.shimmer} ${styles.projectImage}`} />
      <div className={styles.content}>
        <div className={`${styles.shimmer} ${styles.title}`} />
        <div className={`${styles.shimmer} ${styles.line}`} />
        <div className={`${styles.shimmer} ${styles.shortLine}`} />
      </div>
    </div>
  );
}

export function LivePlayerSkeleton() {
  return <div className={`${styles.shimmer} ${styles.player}`} aria-hidden="true" />;
}

export function ArticleCardSkeleton() {
  return (
    <div className={`${styles.card} ${styles.content}`} aria-hidden="true">
      <div className={`${styles.shimmer} ${styles.shortLine}`} />
      <div className={`${styles.shimmer} ${styles.title}`} />
      <div className={`${styles.shimmer} ${styles.line}`} />
      <div className={`${styles.shimmer} ${styles.line}`} />
      <div className={`${styles.shimmer} ${styles.shortLine}`} />
    </div>
  );
}
