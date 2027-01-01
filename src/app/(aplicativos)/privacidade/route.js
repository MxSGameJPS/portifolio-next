import { contato, pagina } from "../_documentos/pagina.js";

export const dynamic = "force-static";

export function GET() {
  return pagina({
    rota: "privacidade",
    titulo: "Política de Privacidade",
    resumo: "Esta política explica como Saulo Pavanello trata dados nos aplicativos e jogos que indicam esta página. As informações usadas dependem dos recursos que você utiliza.",
    conteudo: `
      <div class="contato">
        <p><strong>Responsável pelo tratamento</strong><br>Saulo Pavanello</p>
        <p>Dúvidas ou solicitações sobre seus dados<br>${contato("Privacidade dos meus dados")}</p>
      </div>
      <h2>O que fica no seu aparelho</h2>
      <p>Nos recursos locais, o aplicativo salva no aparelho as informações que você inclui, as configurações e, nos jogos, dados como progresso, recordes e inventário. Esses dados permitem retomar o uso de onde você parou. O desenvolvedor não recebe o conteúdo que fica exclusivamente no aparelho.</p>
      <p>Se você exportar ou compartilhar um arquivo, a cópia será enviada ao destino escolhido por você. Esse destino e os backups do sistema podem conservar cópias mesmo depois que você apagar o original.</p>

      <h2>Quando há troca de dados</h2>
      <p>Consulte o aviso do próprio aplicativo e a seção “Segurança dos dados” na loja para identificar os recursos disponíveis. Um jogo sem cadastro, por exemplo, pode processar uma compra sem criar uma conta com o desenvolvedor.</p>
      <ul>
        <li><strong>Conta e sincronização.</strong> Nos apps com esses recursos, nome, e-mail, identificador da conta, dados de autenticação e registros escolhidos para sincronização servem para identificar você, recuperar acesso e manter seu conteúdo disponível.</li>
        <li><strong>Compras.</strong> Quando você paga pelo Google Play, o Google processa o pagamento. Para validar e entregar o produto, restaurar direitos e atender pedidos de suporte, usamos dados como produto, identificador do pedido, token, data e estado da transação. O Google Play não fornece ao app o número completo do seu cartão.</li>
        <li><strong>Atendimento.</strong> Ao entrar em contato, você fornece seu endereço de e-mail, mensagem e eventuais anexos. Usamos esse material para investigar o problema, responder e acompanhar o pedido. Evite incluir informações pessoais desnecessárias.</li>
        <li><strong>Serviços online.</strong> Durante a conexão, os serviços de hospedagem podem processar endereço IP, data, horário, versão do aplicativo ou navegador e registros de erro para entregar o conteúdo, corrigir falhas e proteger o acesso. Isso também vale ao abrir esta página.</li>
      </ul>
      <h2>Permissões e recursos específicos</h2>
      <p>Se um recurso precisar de uma permissão do Android, como acesso à câmera para anexar uma foto ou envio de notificações para lembretes, você pode controlar a autorização em Configurações › Apps › Permissões. Negar a permissão pode impedir a função correspondente.</p>
      <p>Recursos que tratam dados sensíveis, como informações de saúde, ou usam localização, publicidade ou ferramentas de análise exigem informações específicas sobre os dados, a finalidade e os serviços envolvidos. Quando presentes, os avisos de privacidade do aplicativo complementam esta política. A autorização do aparelho não substitui o consentimento exigido por lei.</p>

      <h2>Finalidades e compartilhamento</h2>
      <p>Tratamos as informações necessárias para prestar o serviço solicitado, cumprir obrigações legais e exercer direitos. Para proteger o serviço e prevenir fraudes, podemos usar o legítimo interesse quando aplicável, respeitando seus direitos. Quando o tratamento depender de consentimento, você poderá retirá-lo.</p>
      <p>Conforme a função utilizada, podem receber os dados necessários os prestadores de hospedagem, autenticação, armazenamento e e-mail, além do Google Play nas compras. Dados também podem ser fornecidos a autoridades quando houver exigência legal. Alguns prestadores operam fora do Brasil. Nesses casos, aplicam-se as garantias de transferência internacional previstas na legislação.</p>
      <p>Para conhecer o tratamento realizado pelo Google em seus próprios serviços, consulte a <a href="https://policies.google.com/privacy?hl=pt-BR">Política de Privacidade do Google</a>.</p>

      <h2>Proteção e tempo de conservação</h2>
      <p>Para os dados sob nossa responsabilidade, adotamos medidas proporcionais ao risco, como controle de acesso e conexões protegidas na transmissão. Proteja seu aparelho com bloqueio de tela e guarde arquivos exportados em local seguro.</p>
      <ul>
        <li>Os registros locais permanecem até você apagá-los, limpar os dados do app ou desinstalá-lo, ressalvadas cópias externas e backups.</li>
        <li>Dados de conta e conteúdo sincronizado permanecem enquanto necessários à conta ou ao serviço. Ao excluir a conta, os dados associados são apagados, salvo os registros que precisem ser conservados pelos motivos abaixo.</li>
        <li>Mensagens de suporte e registros técnicos são mantidos pelo tempo necessário ao atendimento ou à apuração de incidentes. Comprovantes de transações e registros necessários para obrigações legais, prevenção de fraude ou defesa de direitos podem permanecer pelo prazo aplicável a cada finalidade, com acesso restrito.</li>
      </ul>
      <h2>Seus direitos</h2>
      <p>Você pode solicitar confirmação de tratamento, acesso, correção, informações sobre compartilhamento e, quando cabível, portabilidade, anonimização, bloqueio ou exclusão. Também pode revogar o consentimento e se opor a tratamento irregular. Para proteger seus dados, pode ser necessário confirmar sua identidade.</p>
      <p>Envie o nome do aplicativo e o pedido para ${contato("Exercício de direitos sobre dados pessoais")}. Você também pode recorrer à <a href="https://www.gov.br/anpd/pt-br/assuntos/titular-de-dados">ANPD</a>.</p>
      <p><a href="/excluir-conta">Excluir minha conta e os dados associados</a><br>
      <a href="/excluir-dados">Apagar dados sem encerrar minha conta</a></p>
      <h2>Crianças e adolescentes</h2>
      <p>Quando o aplicativo for usado por crianças ou adolescentes, o tratamento deve observar seu melhor interesse e as regras de consentimento aplicáveis. Pais e responsáveis podem usar o canal de privacidade para esclarecer dúvidas ou pedir a exclusão de dados.</p>
      <h2>Atualizações desta política</h2>
      <p>O início desta página indica a última revisão. Mudanças relevantes nos usos de dados serão informadas no aplicativo afetado, com nova solicitação de consentimento quando necessária.</p>`,
  });
}
