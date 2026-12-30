"use client";

import React, { useState, useEffect, useRef } from "react";
import { getAccordionContent, PlatformContent } from "../../services/api";
import EmConstrucao from "./EmConstrucao";
import styles from "./Accordion.module.css";

export default function Accordion() {
  const [data, setData] = useState<PlatformContent[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(0); // Default open first
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    getAccordionContent().then((content) => {
      setData(content);
      // Initialize button refs array
      buttonRefs.current = buttonRefs.current.slice(0, content.length);
    });
  }, []);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  // Keyboard navigation on headers
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const total = data.length;
    if (total === 0) return;

    let targetIndex: number | null = null;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        targetIndex = (index + 1) % total;
        break;
      case "ArrowUp":
        e.preventDefault();
        targetIndex = (index - 1 + total) % total;
        break;
      case "Home":
        e.preventDefault();
        targetIndex = 0;
        break;
      case "End":
        e.preventDefault();
        targetIndex = total - 1;
        break;
      default:
        break;
    }

    if (targetIndex !== null && buttonRefs.current[targetIndex]) {
      buttonRefs.current[targetIndex]?.focus();
    }
  };

  return (
    <div className={styles.accordion} role="presentation">
      {data.map((section, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={section.platform} className={`${styles.item} ${isOpen ? styles.itemActive : ""}`}>
            {/* Accordion Header */}
            <h3 className={styles.header}>
              <button
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
                type="button"
                className={styles.trigger}
                onClick={() => toggleAccordion(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                aria-expanded={isOpen}
                aria-controls={`accordion-panel-${index}`}
                id={`accordion-header-${index}`}
              >
                <span>{section.platform}</span>
                <span className={`${styles.arrow} ${isOpen ? styles.arrowActive : ""}`} aria-hidden="true">
                  ▼
                </span>
              </button>
            </h3>

            {/* Accordion Panel */}
            <div
              id={`accordion-panel-${index}`}
              role="region"
              aria-labelledby={`accordion-header-${index}`}
              className={`${styles.panel} ${isOpen ? styles.panelOpen : ""}`}
              style={{
                maxHeight: isOpen ? "800px" : "0",
                display: isOpen || typeof window === "undefined" ? "block" : "none"
              }}
            >
              <ul className={styles.contentList}>
                {section.items.map((item) => (
                  <li key={item.id}>
                    {item.isConstruction ? (
                      <EmConstrucao
                        title={section.platform === "Inglês sem gramática travada" ? "Estamos arrumando o inglês" : "Estamos arrumando aqui"}
                        text={section.platform === "Inglês sem gramática travada"
                          ? "Correções de questões de vestibular/ENEM e dicas de inglês estão a caminho."
                          : "Fofão e Venelope estão supervisionando a obra. Volta já já que vai ter coisa boa aqui."}
                      />
                    ) : (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.contentLink}
                      >
                        <span className={styles.itemTitle}>{item.title}</span>
                        <div className={styles.itemMeta}>
                          {item.date && <span className={styles.date}>{item.date}</span>}
                          {item.durationOrDetail && (
                            <span className={styles.detailTag} aria-label={`Duração ou detalhe: ${item.durationOrDetail}`}>
                              {item.durationOrDetail}
                            </span>
                          )}
                        </div>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
