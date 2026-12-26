import { meta, faqItems } from "./data";
import { serviceJsonLd } from "../_services/schema";

const TITLE = `${meta.title} | Saulo Pavanello`;

export const metadata = {
  title: { absolute: TITLE },
  description: meta.description,
  alternates: { canonical: meta.path },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    title: TITLE,
    description: meta.description,
    url: meta.path,
    images: [meta.image],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: meta.description,
    images: [meta.image],
  },
};

export default function CriacaoDeSitesDoisIrmaosLayout({ children }) {
  const jsonLd = serviceJsonLd({ ...meta, faqItems });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
