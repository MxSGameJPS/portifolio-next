export const estilos = `
  * { box-sizing: border-box }
  :root { color: #1b1a17; background: #fffdf9; font: 17px/1.68 system-ui, sans-serif }
  body { width: min(1080px, 90%); margin: auto; overflow-wrap: anywhere }
  header, footer { display: flex; align-items: baseline; flex-wrap: wrap; justify-content: space-between;
    gap: 4px 20px; padding: 24px 0; border-bottom: 1px solid #dcd5c9 }
  header strong { font-size: 1.22rem; letter-spacing: -.045em }
  header strong::before { content: ""; display: inline-block; margin-right: 12px;
    width: 10px; height: 10px; background: #ac7628; transform: rotate(45deg) }
  header span, .data { color: #645c50; font-size: .83rem }
  .grade { display: grid; grid-template-columns: 205px minmax(0, 730px);
    gap: clamp(32px, 7vw, 105px); margin: 58px 0 84px }
  nav { position: sticky; top: 26px; align-self: start; display: flex; flex-direction: column }
  nav a { border-left: 2px solid #e3ddd2; text-decoration: none; padding: 10px 18px;
    font-size: .93rem; color: #554f44 }
  nav a[aria-current] { border-color: #ac7628; color: #201e19; background: #f5efe4; font-weight: 700 }
  a { color: #794809; text-underline-offset: .2em; overflow-wrap: anywhere }
  a:hover { color: #1b1a17; text-decoration: underline }
  a:focus-visible { outline: 3px solid #905e14; outline-offset: 3px }
  .pular { position: absolute; top: -90px; background: white; padding: 8px 16px }
  .pular:focus { top: 8px }
  h1, h2 { text-wrap: balance; letter-spacing: -.04em; line-height: 1.13 }
  h1 { font: 500 clamp(2.25rem, 5.3vw, 3.8rem)/1.06 Georgia, serif; margin: 13px 0 20px }
  h2 { font-size: 1.36rem; margin: 2em 0 .65em }
  p, ul, ol { margin: 0 0 1em }
  .resumo { font-size: 1.15rem; line-height: 1.55; color: #48433b }
  .data { margin: 0 }
  ul, ol { padding-left: 1.35em }
  li { padding-left: .25em; margin: .5em 0 }
  li::marker { color: #825817; font-weight: 700 }
  blockquote { border-left: 2px solid #dcd5c9; margin: 1em 0; padding-left: 16px; color: #48433b }
  .contato { background: #f5f1eb; border-left: 3px solid #b7802e; padding: 20px 24px; margin: 24px 0 }
  .contato p:last-child { margin-bottom: 0 }
  .contato a { font-weight: 650 }
  footer { border-top: 1px solid #dcd5c9; border-bottom: 0; font-size: .88rem }
  @media (max-width: 800px) {
    .grade { display: flex; flex-direction: column; gap: 28px; margin: 12px 0 40px }
    nav { position: static; flex-direction: row; flex-wrap: wrap; gap: 2px }
    nav a { padding: 10px 9px; border: none; border-bottom: 2px solid transparent; font-size: .86rem }
    header, footer { padding: 16px 0 }
    .contato { padding: 16px }
    .resumo { font-size: 1.06rem }
  }
  @media print {
    .grade { display: block; margin: 18px 0 }
    nav, .pular { display: none }
    :root { font-size: 11pt; background: white; color: black }
    h2 { break-after: avoid }
    .contato { break-inside: avoid }
  }
`;
