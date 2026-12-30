"use client";

import React, { useState } from "react";
import { Project } from "../../services/api";
import ProjectCard from "./ProjectCard";
import styles from "./PortfolioGrid.module.css";

interface PortfolioGridProps {
  projects: Project[];
}

type CategoryFilter = "Todos" | "Acessibilidade" | "Games" | "Web" | "Outros";

export default function PortfolioGrid({ projects }: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("Todos");

  const categories: CategoryFilter[] = ["Todos", "Acessibilidade", "Games", "Web", "Outros"];

  const filteredProjects = selectedCategory === "Todos"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className={styles.container}>
      {/* Category filters toolbar */}
      <nav aria-label="Filtrar projetos por categoria">
        <ul className={styles.filters}>
          {categories.map((category) => (
            <li key={category}>
              <button
                type="button"
                className={`${styles.filterBtn} ${selectedCategory === category ? styles.activeFilter : ""}`}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                aria-label={`Filtrar por ${category}`}
              >
                {category}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Projects Cards Grid */}
      {filteredProjects.length > 0 ? (
        <div className={styles.grid}>
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className={styles.emptyState} role="status">
          <span style={{ fontSize: "2rem", display: "block", marginBottom: "1rem" }}>🔍</span>
          <p style={{ margin: 0 }}>Nenhum projeto encontrado nesta categoria no momento.</p>
        </div>
      )}
    </div>
  );
}
