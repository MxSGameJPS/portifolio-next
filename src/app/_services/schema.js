// Builds a connected @graph (Service linked to the site-wide Person + FAQPage)
// for every service landing page. Keeps structured data identical across routes.

const SITE = "https://www.saulopavanello.com.br";

export function breadcrumbJsonLd(pageUrl, trail) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}/#breadcrumb`,
    itemListElement: [{ name: "Início", url: SITE }, ...trail].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function serviceJsonLd({
  path,
  name,
  serviceType,
  image,
  description,
  offers = [],
  faqItems = [],
}) {
  const PAGE = `${SITE}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbJsonLd(PAGE, [{ name, url: PAGE }]),
      {
        "@type": "Service",
        "@id": `${PAGE}/#service`,
        name,
        serviceType,
        url: PAGE,
        image: `${SITE}${image}`,
        description,
        provider: { "@id": `${SITE}/#person` },
        areaServed: [
          "Dois Irmãos",
          "Ivoti",
          "Novo Hamburgo",
          "Estância Velha",
          "Sapiranga",
          "Campo Bom",
          "São Leopoldo",
        ].map((name) => ({
          "@type": "City",
          name,
          addressRegion: "RS",
          addressCountry: "BR",
        })).concat({ "@type": "Country", name: "Brasil" }),
        mainEntityOfPage: PAGE,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name,
          itemListElement: offers.map((o) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: o },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${PAGE}/#faq`,
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };
}
