import { whatsappLink } from "@/services/contact";
import { getServices } from "@/services/cms";
import styles from "./servicos.module.css";

const priceFormat = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", minimumFractionDigits: 0 });

export const revalidate = 60;

export default async function Servicos() {
  const services = await getServices();
  const packages = services
    .filter((service) => service.type === "setup")
    .map((service) => ({
      name: service.name,
      price: service.price === undefined ? "Sob consulta" : priceFormat.format(service.price).replace(/\s/g, " "),
      description: service.description,
    }));

  return (
    <div className={`container ${styles.page}`}>
      <h1>Preços e Serviços</h1>
      <p className={styles.intro}>
        Soluções para sua transmissão, aprendizado e projetos digitais.
        Converse comigo para definir o que melhor atende às suas necessidades.
      </p>

      <section className={styles.section} aria-labelledby="setup-title">
        <h2 id="setup-title">Pacotes de Setup de Stream</h2>
        <p>O escopo e os entregáveis de cada pacote são combinados no primeiro contato.</p>
        <div className={styles.tableWrapper} role="region" aria-label="Tabela de pacotes de setup" tabIndex={0}>
          <table className={styles.table}>
            <caption>Comparação de preços dos pacotes de setup de stream</caption>
            <thead>
              <tr>
                <th scope="col">Pacote</th>
                <th scope="col">Preço</th>
                <th scope="col">Entregáveis</th>
                <th scope="col">Contato</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((item) => (
                <tr key={item.name}>
                  <th scope="row">{item.name}</th>
                  <td>{item.price}</td>
                  <td><ul><li>{item.description || "Escopo e entregáveis a combinar"}</li></ul></td>
                  <td>
                    <a
                      className="btn-secondary"
                      href={whatsappLink(`Olá! Gostaria de saber mais sobre o pacote de setup ${item.name} (${item.price}).`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Consultar pacote ${item.name} pelo WhatsApp`}
                    >
                      Consultar pacote
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.note}>
          Os serviços de setup podem envolver OBS, filtros de áudio e ações em C# no Streamer.bot, conforme o escopo combinado.
        </p>
      </section>

      <section className={styles.section} aria-labelledby="english-title">
        <h2 id="english-title">Aulas Particulares de Inglês</h2>
        <p>Inglês prático para TI, games, filmes e músicas, com foco nos seus objetivos.</p>
        <ul className={styles.list}>
          <li>Uma aula por semana</li>
          <li>Duas aulas por semana</li>
          <li>Cursos intensivos e preparatórios</li>
        </ul>
        <p>Modalidade, duração e demais detalhes são ajustados aos seus objetivos no primeiro contato.</p>
        <a
          href={whatsappLink("Olá! Gostaria de agendar uma aula experimental de inglês.")}
          className="btn-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Agendar aula experimental pelo WhatsApp
        </a>
      </section>

      <section className={styles.section} aria-labelledby="development-title">
        <h2 id="development-title">Desenvolvimento e Automações</h2>
        <p>Landing pages, sites acessíveis e automações em JS/Python desenvolvidos sob medida.</p>
        <a
          href={whatsappLink("Olá! Gostaria de um orçamento para um projeto de desenvolvimento ou automação.")}
          className="btn-secondary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Solicitar orçamento pelo WhatsApp
        </a>
      </section>
    </div>
  );
}
