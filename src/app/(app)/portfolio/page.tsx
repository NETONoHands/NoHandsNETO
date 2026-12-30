import React from "react";
import Link from "next/link";
import { getProjects } from "@/services/cms";
import PortfolioGrid from "@/components/ui/PortfolioGrid";

export const metadata = {
  title: "Portfólio de Projetos | NoHandsNETO",
  description:
    "Explore os projetos desenvolvidos pelo Neto (NoHandsNETO): ferramentas, aplicações web e sistemas construídos em diferentes etapas da trajetória.",
};

export const revalidate = 60;

export default async function Portfolio() {
  const projects = await getProjects();

  return (
    <div className="container" style={{ padding: "4rem 1.5rem" }}>
      <header style={{ marginBottom: "3rem", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.75rem", marginBottom: "1rem" }}>Meu Portfólio</h1>
        <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto", fontSize: "1.15rem" }}>
          Explore meus trabalhos de desenvolvimento web, ferramentas de tecnologia assistiva open-source e overlays
          interativos para criadores.
        </p>
      </header>

      {/* Renders the interactive, filtered grid */}
      <PortfolioGrid projects={projects} />
      <section style={{ marginTop: "4rem", textAlign: "center" }}>
        <h2>Tem uma ideia? Manda pra mim</h2>
        <Link href="/contato" className="btn-primary">Conversar</Link>
      </section>
    </div>
  );
}
