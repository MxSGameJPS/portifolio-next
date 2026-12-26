import ServicePage from "../_services/ServicePage";
import { benefits, faqItems, features, infoParagraphs, methodSteps } from "./data";

export default function CriacaoDeSitesDoisIrmaosPage() {
  return (
    <ServicePage
      eyebrow="DOIS IRMÃOS · RS"
      heroVariant="compact"
      headline="Criação de sites em Dois Irmãos, direto com quem desenvolve."
      subheadline="Para empresas que já são conhecidas na cidade e querem ser encontradas no Google também."
      description="Desenvolvo sites para comércios, clínicas, restaurantes e prestadores de serviço de Dois Irmãos e região, com WhatsApp, versão para celular e estrutura para buscas locais."
      ctaPrimary="Quero um site para minha empresa"
      ctaSecondary={{ href: "/previas", label: "Ver prévias de sites" }}
      heroFacts={[
        { title: "Daqui da cidade", text: "um profissional de Dois Irmãos responsável pelo projeto" },
        { title: "Sem intermediários", text: "você conversa comigo do início ao fim" },
        { title: "Pensado para o celular", text: "onde a maioria dos clientes vai abrir" },
      ]}
      quote="Seu cliente já procura no Google. Falta ele encontrar você."
      infoParagraphs={infoParagraphs}
      featuresEyebrow="PARA QUEM É"
      featuresHeading="Sites para o tipo de negócio que move a cidade."
      features={features}
      benefits={benefits}
      methodHeading="Da primeira conversa ao site no ar."
      methodSteps={methodSteps}
      faqHeading="O que empresas daqui costumam perguntar."
      faqItems={faqItems}
    />
  );
}
