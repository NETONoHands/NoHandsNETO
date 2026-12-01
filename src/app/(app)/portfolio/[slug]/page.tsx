import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getProjects } from "@/services/cms";
import styles from "./detail.module.css";

interface ProjectDetailProps {
  params: Promise<{ slug: string }>;
}

export const revalidate = 60;

// Generate dynamic SEO metadata
export async function generateMetadata({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Projeto Não Encontrado | NoHandsNETO",
      description: "O projeto solicitado não pôde ser encontrado.",
    };
  }

  return {
    title: `${project.title} | Portfólio NoHandsNETO`,
    description: project.summary,
  };
}

// Pre-render pages for SSG (Next.js performance optimization)
export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetail({ params }: ProjectDetailProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  // If project is not found, trigger Next.js default notFound page
  if (!project) {
    notFound();
  }

  return (
    <div className={styles.container}>
      {/* Back Link */}
      <Link href="/portfolio" className={styles.backLink} aria-label="Voltar para a lista de projetos">
        Voltar para Portfólio
      </Link>

      {/* Header Info */}
      <header className={styles.header}>
        <span className={styles.category}>{project.category}</span>
        <h1 className={styles.title}>{project.title}</h1>

        {/* Tech Badges */}
        <ul
          style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", listStyle: "none", marginTop: "1rem" }}
          aria-label="Tecnologias utilizadas"
        >
          {project.techStack.map((tech) => (
            <li
              key={tech}
              style={{
                fontSize: "0.8rem",
                backgroundColor: "var(--bg-tertiary)",
                border: "1px solid var(--glass-border)",
                padding: "0.25rem 0.75rem",
                borderRadius: "var(--radius-sm)",
                color: "var(--accent-secondary)",
                fontWeight: "700",
              }}
            >
              {tech}
            </li>
          ))}
        </ul>
      </header>

      {/* Main Content Sections */}
      <div className={styles.content}>
        {/* Description Section */}
        <section className={styles.section} aria-labelledby="detail-desc-title">
          <h2 id="detail-desc-title" className={styles.sectionTitle}>
            Sobre o Projeto
          </h2>
          <p className={styles.text}>{project.description}</p>
        </section>

        {/* Accessibility Features Section */}
        {project.accessibilityFeatures.length > 0 && (
          <section className={styles.section} aria-labelledby="detail-a11y-title">
            <h2 id="detail-a11y-title" className={styles.sectionTitle}>
              Recursos de Acessibilidade Implementados
            </h2>
            <p className={styles.text} style={{ marginBottom: "1.5rem" }}>
              Nenhum projeto de tecnologia está completo sem garantir que qualquer pessoa possa utilizá-lo de forma autônoma.
              Neste projeto, incorporei os seguintes recursos para WCAG e acessibilidade física:
            </p>
            <ul className={styles.featureList} aria-label="Lista de recursos de acessibilidade">
              {project.accessibilityFeatures.map((feature, i) => (
                <li key={i} className={styles.featureCard}>
                  <span className={styles.check} aria-hidden="true">
                    ✓
                  </span>
                  <span className={styles.featureText}>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* External URLs / Actions Panel */}
        <section className={styles.actions} aria-label="Links externos do projeto">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <span>💻 Repositório GitHub</span>
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <span>🌐 Acessar Demo Online</span>
            </a>
          )}
        </section>
      </div>
    </div>
  );
}
