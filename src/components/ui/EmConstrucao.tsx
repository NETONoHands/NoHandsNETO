import Image from "next/image";
import styles from "./EmConstrucao.module.css";

interface EmConstrucaoProps {
  title?: string;
  text?: string;
}

export default function EmConstrucao({
  title = "Estamos arrumando aqui",
  text = "Fofão e Venelope estão supervisionando a obra. Volta já já que vai ter coisa boa aqui.",
}: EmConstrucaoProps) {
  return (
    <div className={styles.container} role="status">
      <div className={styles.mascotes} aria-label="Fofão e Venelope supervisionando">
        <div className={styles.photo}>
          <Image
            src="/assets/fofao.jpeg"
            alt="Fofão, gato branco com manchas pretas"
            width={160}
            height={160}
            className={styles.image}
          />
        </div>
        <div className={styles.photo}>
          <Image
            src="/assets/venelope.jpeg"
            alt="Venelope, gata tigrada"
            width={160}
            height={160}
            className={styles.image}
          />
        </div>
      </div>
      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.text}>{text}</p>
      </div>
    </div>
  );
}
