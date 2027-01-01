import { contato, email, pagina } from "../_documentos/pagina.js";

export const dynamic = "force-static";

export function GET() {
  return pagina({
    rota: "excluir-conta",
    titulo: "Excluir conta e dados",
    resumo: "Solicite a exclusão da sua conta e dos dados associados em um aplicativo de Saulo Pavanello. Você pode fazer o pedido mesmo se já desinstalou o app.",
    conteudo: `
      <div class="contato">
        <p>${contato("Excluir minha conta e os dados associados", "Solicitar exclusão por e-mail")}</p>
        <p>Se preferir, escreva para <strong>${email}</strong>. Informe o nome do aplicativo e envie a mensagem do e-mail usado na conta, se possível.</p>
      </div>
      <p>Exemplo de mensagem</p>
      <blockquote>Quero excluir minha conta no aplicativo [nome do app] e todos os dados associados a ela.</blockquote>
      <p>Se tiver perdido o acesso ao e-mail original, avise na mensagem. Podemos pedir informações para confirmar que a conta pertence a você. Não envie senhas, códigos de acesso nem documentos no primeiro contato.</p>
      <h2>O que acontece com o pedido</h2>
      <ol>
        <li>O suporte verifica a titularidade e informa qualquer etapa necessária e o prazo aplicável ao seu caso.</li>
        <li>Após a verificação, excluímos a conta, o perfil, as credenciais do app, o conteúdo sincronizado e os vínculos com a conta sob nosso controle.</li>
        <li>O suporte informa a conclusão pelo e-mail de contato. A exclusão é definitiva. Se precisar manter uma cópia dos seus registros, exporte-os antes, quando essa opção estiver disponível.</li>
      </ol>
      <h2>O que pode permanecer</h2>
      <p>Comprovantes de transação e registros necessários para cumprir obrigações legais, prevenir fraude ou exercer direitos podem ser conservados com acesso restrito pelo prazo exigido por lei ou necessário para resolver a pendência. Dados guardados só no seu dispositivo, arquivos exportados e cópias pessoais precisam ser <a href="/excluir-dados">apagados por você</a>.</p>
      <p>O pedido não exclui sua conta Google. Se tiver assinatura ativa, verifique o <a href="https://play.google.com/store/account/subscriptions">cancelamento no Google Play</a> para evitar novas cobranças. O pedido de exclusão pode ser feito independentemente do cancelamento.</p>
      <h2>Outras formas de exclusão</h2>
      <p>Para o <strong>Vida Leve</strong>, consulte as <a href="/vida-leve/excluir-conta">instruções e os prazos específicos do Vida Leve</a>.</p>
      <p>Se o app não cria uma conta ou se você quer manter seu cadastro, veja <a href="/excluir-dados">como apagar apenas os dados</a>.</p>`,
  });
}
