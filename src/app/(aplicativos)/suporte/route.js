import { contato, pagina } from "../_documentos/pagina.js";

export const dynamic = "force-static";

export function GET() {
  return pagina({
    rota: "suporte",
    titulo: "Suporte aos aplicativos",
    resumo: "Precisa de ajuda com um aplicativo ou jogo de Saulo Pavanello? Informe o nome do app no e-mail para que o atendimento identifique o produto certo.",
    conteudo: `
      <div class="contato">
        <p><strong>Fale com o suporte</strong><br>${contato("Ajuda com um aplicativo")}</p>
        <p>Se o botão de e-mail não abrir, copie o endereço acima e envie a mensagem pelo serviço de sua preferência.</p>
      </div>
      <h2>Problemas ao usar o app</h2>
      <p>Conte o que estava fazendo, o que aconteceu e se apareceu uma mensagem de erro. Se souber, inclua o modelo do aparelho e as versões do Android e do aplicativo.</p>
      <p>Oculte dados pessoais em capturas de tela. Não envie senhas, códigos, números de cartão, documentos ou informações de saúde. Se o aplicativo guarda dados apenas no celular, evite desinstalá-lo ou limpar o armazenamento antes de procurar ajuda.</p>
      <h2>Compras e assinaturas</h2>
      <p>Se o pagamento foi aprovado e a compra não apareceu, confira a conta usada na loja e reabra o app com internet. Use a opção de restaurar compras, se disponível. Antes de pagar novamente, ${contato("Ajuda com compra no Google Play", "fale com o suporte")} e informe o produto e a data aproximada.</p>
      <ul>
        <li><a href="https://play.google.com/store/account/subscriptions">Gerenciar ou cancelar uma assinatura</a></li>
        <li><a href="https://support.google.com/googleplay/answer/2479637?hl=pt-BR">Consultar as opções de reembolso do Google Play</a></li>
      </ul>
      <h2>Conta e privacidade</h2>
      <ul>
        <li><a href="/excluir-conta">Excluir minha conta e todos os dados associados</a></li>
        <li><a href="/excluir-dados">Excluir dados específicos ou limpar registros locais</a></li>
        <li><a href="/privacidade">Consultar a Política de Privacidade e meus direitos</a></li>
      </ul>`,
  });
}
