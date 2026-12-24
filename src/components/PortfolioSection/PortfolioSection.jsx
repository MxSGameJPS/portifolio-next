import data from "./projetosData.json";
import Link from "next/link";
import styles from "./portfolioSection.module.css";
import SpiralGallery from "../SpiralGallery/SpiralGallery";

const FEATURED_SUMMARIES = new Map([
  [7, "Plataforma que conecta clientes e advogados com apoio de IA generativa."],
  [31, "Toolkit open source que encontra o uso de criptografia no código e prepara migrações para revisão."],
  [27, "Aplicativo que reúne turismo, comércio e eventos de várias cidades."],
  [26, "Site de marca da Rota Viva, com identidade Dia/Noite e animações em GSAP."],
  [24, "API multi-tenant para consulta e acompanhamento de processos públicos."],
  [5, "Aplicativo que transforma registros de atividades e metas de saúde em dados visuais."],
]);

const HOME_CATEGORIES = new Set(["Web", "Mobile", "API - BackEnd", "Api - BackEnd", "Open Source"]);
const FEATURED_ORDER = new Map([...FEATURED_SUMMARIES.keys()].map((id, index) => [id, index]));
const showcaseRank = (project) => FEATURED_ORDER.get(project.id) ?? FEATURED_ORDER.size;

const TECH_KEYWORDS = [
  "Next.js",
  "React Native",
  "React",
  "Fastify",
  "GSAP",
  "Supabase",
  "Stripe",
  "OpenAI",
  "Gemini",
  "Zod",
  "PostgreSQL",
  "MongoDB",
  "Node.js",
  "Express",
  "Docker",
  "Tailwind",
  "Firebase",
  "Prisma",
  "TypeScript",
  "Redis",
  "CycloneDX",
];

function pickTech(stack = []) {
  const joined = stack.join(" ");
  const found = TECH_KEYWORDS.filter((keyword) => joined.includes(keyword));
  const cleaned = found.includes("React Native")
    ? found.filter((keyword) => keyword !== "React")
    : found;
  return cleaned.slice(0, 4);
}

export default function PortfolioSection() {
  const projects = data.portfolio
    .filter((project) => project.importance === "1" && HOME_CATEGORIES.has(project.tag))
    .sort((a, b) => showcaseRank(a) - showcaseRank(b))
    .map((project) => ({
      id: project.id,
      name: project.name,
      category: project.category,
      summary: FEATURED_SUMMARIES.get(project.id),
      cover: project.image,
      tech: pickTech(project.tech_stack),
      href: `/portfolio/${project.id}`,
    }));

  return (
    <section className={styles.section} id="portfolio">
      <div className={styles.headingWrap}>
        <span className={styles.eyebrow}>Projetos selecionados</span>
        <h2 className={styles.title}>Software que saiu do código e virou produto.</h2>
        <p className={styles.description}>
          Explore {projects.length} projetos de SaaS, aplicativos, sistemas web, APIs e open source.
        </p>
        <a className={styles.skipGallery} href="#todos-os-projetos">Pular galeria ↓</a>
      </div>
      <SpiralGallery items={projects} title="Projetos selecionados" action="Ver estudo de caso" />
      <Link id="todos-os-projetos" prefetch={false} href="/portfolio" className={styles.ctaButton}>
        Ver todos os projetos <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
