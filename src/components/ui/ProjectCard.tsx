"use client";

import React from "react";
import Link from "next/link";
import { Project } from "../../services/api";
import styles from "./ProjectCard.module.css";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  // Select emoji based on category
  const getCategoryEmoji = (category: string) => {
    switch (category) {
      case "Acessibilidade":
        return "♿";
      case "Games":
        return "🎮";
      case "Web":
        return "🌐";
      default:
        return "🛠️";
    }
  };

  return (
    <article className={styles.card}>
      {/* Decorative Card Header */}
      <div className={styles.imagePlaceholder} aria-hidden="true">
        <span style={{ transform: "scale(1.5)" }}>{getCategoryEmoji(project.category)}</span>
        <span className={styles.categoryTag}>{project.category}</span>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.summary}>{project.summary}</p>

        {/* Accessibility Features Preview (Max 2 for layout consistency) */}
        {project.accessibilityFeatures.length > 0 && (
          <div className={styles.accessibilityFeatureList}>
            <span className={styles.accessibilityTitle}>Recursos Inclusivos</span>
            {project.accessibilityFeatures.slice(0, 2).map((feat, i) => (
              <div key={i} className={styles.a11yFeatureItem}>
                <span className={styles.a11yCheck}>✓</span>
                <span>{feat}</span>
              </div>
            ))}
          </div>
        )}

        {/* Tech Stack tags */}
        <ul className={styles.techList} aria-label={`Tecnologias utilizadas em ${project.title}`}>
          {project.techStack.map((tech) => (
            <li key={tech} className={styles.techTag}>
              {tech}
            </li>
          ))}
        </ul>
      </div>

      {/* Action Footer */}
      <div className={styles.cardFooter}>
        <Link
          href={`/portfolio/${project.slug}`}
          className={styles.learnMoreLink}
          aria-label={`Saber mais sobre o projeto ${project.title}`}
        >
          Saber mais
        </Link>
      </div>
    </article>
  );
}
