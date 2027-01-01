import { estilos } from "./estilos.js";

export const email = "devmobile@saulopavanello.com.br";
const links = {
  privacidade: "Privacidade",
  termos: "Termos de uso",
  "excluir-conta": "Excluir conta",
  "excluir-dados": "Excluir dados",
  suporte: "Suporte",
};

export function contato(assunto, texto = email) {
  return `<a href="mailto:${email}?subject=${encodeURIComponent(assunto)}">${texto}</a>`;
}

// HTML estático independente do layout comercial e de suas tags de medição.
// Usar somente conteúdo editorial local, sem interpolar dados da requisição.
export function pagina({ rota, titulo, resumo, conteudo }) {
  const navegacao = Object.entries(links)
    .map(([slug, nome]) =>
      `<a href="/${slug}"${slug === rota ? ' aria-current="page"' : ""}>${nome}</a>`
    )
    .join("\n");
  const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <meta name="referrer" content="no-referrer">
  <title>${titulo} | Aplicativos de Saulo Pavanello</title>
  <link rel="canonical" href="https://www.saulopavanello.com.br/${rota}">
  <style>${estilos}</style>
</head>
<body>
  <a class="pular" href="#conteudo">Ir para o conteúdo</a>
  <header><strong>Saulo Pavanello</strong><span>Aplicativos e jogos</span></header>
  <div class="grade">
    <nav aria-label="Documentos e atendimento">${navegacao}</nav>
    <main id="conteudo">
      <p class="data">Atualizado em <time datetime="2027-01-01">1 de janeiro de 2027</time></p>
      <h1>${titulo}</h1>
      <p class="resumo">${resumo}</p>
      ${conteudo}
    </main>
  </div>
  <footer><strong>Saulo Pavanello</strong>${contato("Atendimento sobre aplicativo")}</footer>
</body>
</html>`;
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
    },
  });
}
