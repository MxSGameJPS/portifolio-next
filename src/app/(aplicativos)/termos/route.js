import { contato, pagina } from "../_documentos/pagina.js";

export const dynamic = "force-static";

export function GET() {
  return pagina({
    rota: "termos",
    titulo: "Termos de Uso",
    resumo: "Estes termos se aplicam aos aplicativos e jogos de Saulo Pavanello que indicam esta página. Cada aplicativo informa seus recursos, preços e condições específicas.",
    conteudo: `
      <h2>Uso dos aplicativos</h2>
      <p>Você pode instalar e usar o aplicativo para as finalidades descritas na loja e nas condições da licença adquirida. Respeite os direitos de outras pessoas, a classificação etária e as regras da plataforma. Quando necessário, menores de idade devem usar o aplicativo e fazer compras com autorização dos responsáveis.</p>
      <p>Não tente acessar a conta de outra pessoa, manipular pagamentos, fraudar recompensas ou prejudicar o funcionamento do serviço.</p>
      <h2>Contas e arquivos</h2>
      <p>Quando houver cadastro, mantenha seus dados de acesso em segurança e avise o suporte caso perceba uso indevido. Você continua titular dos direitos sobre o conteúdo que cria. Ao enviar arquivos ou dados de terceiros, verifique se tem autorização para isso.</p>
      <p>Funções offline podem guardar informações somente no aparelho. Limpar o armazenamento, trocar de aparelho ou desinstalar o app pode apagar dados, inclusive progresso e itens virtuais locais. Se houver opção de exportar, guarde uma cópia antes de fazer essas alterações.</p>
      <h2>Compras e conteúdo digital</h2>
      <p>Antes de confirmar uma compra, confira o produto, o valor, a duração e as condições exibidas na oferta e no Google Play. O catálogo muda conforme o aplicativo.</p>
      <ul>
        <li><strong>Compras avulsas</strong> geram uma cobrança por compra. Nos itens permanentes, use a mesma conta da loja para verificar a restauração de direitos ativos.</li>
        <li><strong>Moedas, gemas e consumíveis</strong> são usados no próprio aplicativo. A restauração de uma compra permanente não reconstitui o saldo local nem os itens já utilizados. Se um pagamento for aprovado e o conteúdo não aparecer, procure o suporte antes de repetir a compra.</li>
        <li><strong>Passes de temporada</strong> valem para o período indicado na oferta. Um passe vendido como compra avulsa não se renova automaticamente.</li>
        <li><strong>Assinaturas</strong> só existem quando oferecidas como tal. Se a oferta incluir renovação automática, a cobrança se repete nas condições apresentadas até o cancelamento. Você pode <a href="https://play.google.com/store/account/subscriptions">gerenciar assinaturas no Google Play</a>.</li>
      </ul>
      <p>Desinstalar o aplicativo ou excluir uma conta não cancela, por si só, uma assinatura na loja. Para pedidos de estorno, consulte as <a href="https://support.google.com/googleplay/answer/2479637?hl=pt-BR">orientações de reembolso do Google Play</a> ou fale com o suporte. Seus direitos previstos na legislação de consumo são preservados.</p>
      <h2>Conteúdo e disponibilidade</h2>
      <p>O código, as marcas e os materiais do aplicativo pertencem aos respectivos titulares. A licença de uso não transfere esses direitos. Componentes de terceiros mantêm suas próprias licenças.</p>
      <p>Compras, restauração e sincronização podem depender de internet e disponibilidade de serviços externos. Atualizações podem corrigir falhas e alterar recursos. As condições da oferta adquirida e os direitos garantidos por lei continuam aplicáveis.</p>
      <h2>Privacidade e atendimento</h2>
      <p>A <a href="/privacidade">Política de Privacidade</a> explica o tratamento de informações e como exercer seus direitos. Você também pode <a href="/excluir-conta">solicitar a exclusão da conta</a>.</p>
      <p>Estes termos seguem a legislação brasileira, sem afastar direitos obrigatórios que se apliquem ao usuário. A data no topo indica a revisão mais recente.</p>
      <div class="contato">Para tirar dúvidas sobre estes termos, escreva para ${contato("Dúvida sobre termos de uso")} e informe o nome do aplicativo.</div>`,
  });
}
