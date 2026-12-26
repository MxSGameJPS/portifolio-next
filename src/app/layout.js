import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import LinkTracking from "../components/Analytics/LinkTracking";

const SITE = "https://www.saulopavanello.com.br";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Criação de Sites e Sistemas em Dois Irmãos | Saulo Pavanello",
    template: "%s | Saulo Pavanello",
  },
  alternates: {
    canonical: "/",
  },
  description:
    "Sites, sistemas, lojas virtuais e aplicativos sob medida, direto com quem desenvolve. Saulo Pavanello, em Dois Irmãos (RS), atende a região e todo o Brasil.",
  applicationName: "Saulo Pavanello",
  category: "technology",
  keywords: [
    "Criação de Sites",
    "Criação de Sites em Dois Irmãos",
    "Desenvolvimento de Sites",
    "Sistemas Empresariais",
    "Desenvolvimento de Aplicativos",
    "Software Engineer",
    "Engenheiro de Software",
    "SaaS",
    "Sistemas Web",
    "React",
    "Next.js",
    "Node.js",
    "React Native",
    "APIs",
    "Inteligência Artificial",
    "Desenvolvimento de Software sob Medida",
    "Saulo Pavanello",
    "Portfólio",
  ],
  authors: [{ name: "Saulo Pavanello", url: SITE }],
  creator: "Saulo Pavanello",
  publisher: "Saulo Pavanello",
  formatDetection: { telephone: false, email: false, address: false },
  manifest: "/manifest.webmanifest",
  verification: {
    other: {
      "msvalidate.01": "8276A0BE06EB4F455FC55062BF0C023A",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/Logo/logohorizontal.png",
    shortcut: "/Logo/logohorizontal.png",
    apple: "/Logo/logohorizontal.png",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE,
    title: "Criação de Sites e Sistemas em Dois Irmãos | Saulo Pavanello",
    description:
      "Sites, sistemas, lojas virtuais e aplicativos sob medida para empresas. Baseado em Dois Irmãos (RS), com atendimento em todo o Brasil.",
    siteName: "Saulo Pavanello",
    images: [
      {
        url: "/ogimage.png",
        width: 1731,
        height: 909,
        type: "image/png",
        alt: "Saulo Pavanello — criação de sites, sistemas e aplicativos",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Criação de Sites e Sistemas em Dois Irmãos | Saulo Pavanello",
    description:
      "Criação de sites, sistemas empresariais, lojas virtuais e aplicativos. Atendimento em Dois Irmãos, região e todo o Brasil.",
    images: ["/ogimage.png"],
    creator: "@saulopavanello",
  },
};

export const viewport = {
  themeColor: "#f5f1eb",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const sameAs = [
    "https://github.com/MxSGameJPS",
    "https://www.linkedin.com/in/saulopavanello/",
    "https://www.instagram.com/saulopavanello.tech/",
    "https://www.youtube.com/@saulopavanello",
  ];

  const baseCity = {
    "@type": "City",
    name: "Dois Irmãos",
    addressRegion: "RS",
    addressCountry: "BR",
  };
  const servedCities = [
    "Dois Irmãos",
    "Novo Hamburgo",
    "São Leopoldo",
    "Sapiranga",
    "Campo Bom",
    "Ivoti",
    "Estância Velha",
    "Sapucaia do Sul",
    "Caxias do Sul",
  ].map((name) => ({
    "@type": "City",
    name,
    addressRegion: "RS",
    addressCountry: "BR",
  }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE}/#person`,
        name: "Saulo Pavanello",
        url: SITE,
        jobTitle: "Software Engineer",
        sameAs,
        knowsAbout: [
          "React",
          "Next.js",
          "Node.js",
          "React Native",
          "System Architecture",
          "Artificial Intelligence",
          "SEO",
        ],
        image: `${SITE}/Sobre/saulo_profile.png`,
        description:
          "Software Engineer focado em SaaS, sistemas web, aplicativos, APIs e produtos digitais de alta performance.",
        homeLocation: baseCity,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: SITE,
        name: "Saulo Pavanello — Software Engineer",
        inLanguage: "pt-BR",
        publisher: { "@id": `${SITE}/#person` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE}/#service`,
        name: "Saulo Pavanello — Desenvolvimento de Software",
        url: SITE,
        image: `${SITE}/ogimage.png`,
        description:
          "Criação de sites, sistemas empresariais, lojas virtuais, aplicativos mobile, APIs e produtos digitais sob medida.",
        founder: { "@id": `${SITE}/#person` },
        email: "contato@saulopavanello.com.br",
        telephone: "+55 51 99339-2983",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dois Irmãos",
          addressRegion: "RS",
          addressCountry: "BR",
        },
        priceRange: "$$",
        sameAs,
        areaServed: [...servedCities, { "@type": "Country", name: "Brasil" }],
        knowsAbout: [
          "Desenvolvimento Web",
          "Desenvolvimento Mobile",
          "Desenvolvimento Backend",
          "Inteligência Artificial",
          "UI/UX",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Soluções de Desenvolvimento",
          itemListElement: [
            {
              "@type": "OfferCatalog",
              name: "Desenvolvimento Web",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: "Criação de Sites Profissionais" },
                },
                {
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: "SaaS e Sistemas Web" },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Landing Pages de Alta Conversão",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "E-commerce e Lojas Virtuais",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: "Dashboards e Portais" },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Desenvolvimento Mobile",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: "Aplicativos Android" },
                },
                {
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: "Aplicativos iOS" },
                },
              ],
            },
            {
              "@type": "OfferCatalog",
              name: "Backend, APIs e Integrações",
              itemListElement: [
                {
                  "@type": "Offer",
                  itemOffered: { "@type": "Service", name: "APIs REST e Integrações" },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Modelagem e Gestão de Banco de Dados",
                  },
                },
                {
                  "@type": "Offer",
                  itemOffered: {
                    "@type": "Service",
                    name: "Automação e Inteligência Artificial",
                  },
                },
              ],
            },
          ],
        },
      },
    ],
  };

  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
      </head>
      <body>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-17926381242"
          strategy="lazyOnload"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-17926381242');
          `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LinkTracking />
        {children}
      </body>
    </html>
  );
}
