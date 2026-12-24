import data from "./projetosData.json";
import Link from "next/link";
import styles from "./portfolioSection.module.css";
import SpiralGallery from "../SpiralGallery/SpiralGallery";

// Projetos da galeria da home, na ordem em que aparecem. Os demais ficam em /portfolio.
const FEATURED_PROJECTS = new Map([
  [28, {
    name: "Confeitaria Renascer",
    category: "Padaria e confeitaria",
    summary: "Cardápio, pedidos, mesas e caixa da padaria em um só sistema.",
  }],
  [30, {
    name: "Comanda",
    category: "Restaurante",
    summary: "O cliente pede pelo QR Code e o pedido chega à cozinha, à copa e ao caixa.",
  }],
  [29, {
    name: "Rudiscar",
    category: "Revenda de carros",
    summary: "Site para mostrar o estoque de carros, com painel para manter os anúncios em dia.",
  }],
  [1, {
    name: "Smile Pet Shop",
    category: "Loja virtual",
    summary: "Loja virtual de pet shop para varejo e atacado, com painel de gestão.",
  }],
  [8, {
    name: "QFarma Digital",
    category: "Farmácia",
    summary: "Site de farmácia com informações sobre vacinas, horários e serviços.",
  }],
  [27, {
    name: "Rota Viva",
    category: "Aplicativo de turismo e comércio",
    summary: "Aplicativo que reúne turismo, comércio e eventos de várias cidades.",
  }],
  [7, {
    name: "SocialJurídico",
    category: "Serviços jurídicos",
    summary: "Plataforma que conecta clientes e advogados com apoio de inteligência artificial.",
  }],
  [31, {
    name: "CryptoBridge",
    category: "Segurança para equipes técnicas",
    summary: "Ferramenta aberta que encontra o uso de criptografia em código e prepara a troca para revisão.",
  }],
]);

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
  const projects = [...FEATURED_PROJECTS.keys()]
    .map((id) => data.portfolio.find((project) => project.id === id))
    .filter(Boolean)
    .map((project) => ({
      id: project.id,
      ...FEATURED_PROJECTS.get(project.id),
      cover: project.image,
      tech: pickTech(project.tech_stack),
      href: `/portfolio/${project.id}`,
    }));

  return (
    <section className={styles.section} id="portfolio">
      <div className={styles.headingWrap}>
        <span className={styles.eyebrow}>Projetos selecionados</span>
        <h2 className={styles.title}>Projetos feitos para o dia a dia de cada negócio.</h2>
        <p className={styles.description}>
          Veja {projects.length} exemplos: padaria, restaurante, revenda de carros, pet shop, farmácia e mais.
        </p>
        <a className={styles.skipGallery} href="#todos-os-projetos">Pular galeria ↓</a>
      </div>
      <SpiralGallery items={projects} title="Projetos selecionados" action="Ver como foi feito" />
      <Link id="todos-os-projetos" prefetch={false} href="/portfolio" className={styles.ctaButton}>
        Ver todos os {data.portfolio.length} projetos <span aria-hidden="true">→</span>
      </Link>
    </section>
  );
}
