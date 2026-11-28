"use client";

import { useState } from "react";
import SpiralGallery from "../../components/SpiralGallery/SpiralGallery";
import styles from "./page.module.css";

const categories = ["Todos", "Gastronomia", "Cafés e doces", "Saúde e fitness", "Saúde e estética", "Outros"];
const tints = {
  Gastronomia: "food",
  "Saúde e fitness": "fitness",
  "Saúde e estética": "care",
  Outros: "other",
};

export default function Gallery({ projects }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todos");
  const [view, setView] = useState("spiral");
  const query = search.trim().toLocaleLowerCase("pt-BR");
  const filtered = projects.filter((project) =>
    (category === "Todos" || project.category === category) &&
    project.name.toLocaleLowerCase("pt-BR").includes(query)
  );

  const items = filtered.map((project) => ({
    id: project.id,
    name: project.name,
    category: project.category,
    href: project.url,
    cover: project.image,
    tint: tints[project.category],
  }));

  return (
    <>
      <div className={styles.tools}>
        <label>
          Buscar prévia
          <input
            type="search"
            value={search}
            placeholder="Nome do estabelecimento..."
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
        <div className={styles.filters} role="group" aria-label="Segmentos">
          {categories.map((segment) => (
            <button
              type="button"
              key={segment}
              className={category === segment ? styles.active : undefined}
              aria-pressed={category === segment}
              onClick={() => setCategory(segment)}
            >
              {segment}
            </button>
          ))}
        </div>
      </div>
      <div className={styles.galleryBar}>
        <p className={styles.count} aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "resultado" : "resultados"}
        </p>
        {filtered.length > 0 && (
          <div className={styles.views} role="group" aria-label="Visualização das prévias">
            <button type="button" aria-pressed={view === "spiral"} onClick={() => setView("spiral")}>
              Espiral
            </button>
            <button type="button" aria-pressed={view === "list"} onClick={() => setView("list")}>
              Lista
            </button>
          </div>
        )}
      </div>
      {filtered.length > 0 ? (
        view === "spiral" ? (
          <SpiralGallery
            key={items.map(({ id }) => id).join(",")}
            items={items}
            title="Demonstrações conceituais"
            action="Abrir demonstração"
            external
          />
        ) : (
          <div id="lista-previas" className={styles.grid}>
            {filtered.map((project) => (
              <article className={styles.card} key={project.id}>
                <div className={styles.visual} aria-hidden="true">
                  <span>CONCEITO DIGITAL</span>
                  <strong>{project.name}</strong>
                  <small>PRÉVIA DEMONSTRATIVA</small>
                </div>
                <div className={styles.cardBody}>
                  <p className={styles.tag}>{project.category}</p>
                  <h3>{project.name}</h3>
                  <p>Uma proposta de experiência digital para explorar. Conteúdo e funcionalidades podem ser adaptados ao seu negócio.</p>
                  <a href={project.url} target="_blank" rel="noopener noreferrer">Explorar prévia ↗</a>
                </div>
              </article>
            ))}
          </div>
        )
      ) : <p>Nenhuma prévia encontrada. Experimente outra busca.</p>}
    </>
  );
}
