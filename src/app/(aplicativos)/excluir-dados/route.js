import { contato, email, pagina } from "../_documentos/pagina.js";

export const dynamic = "force-static";

export function GET() {
  return pagina({
    rota: "excluir-dados",
    titulo: "Excluir dados",
    resumo: "Veja como apagar informações em aplicativos de Saulo Pavanello sem encerrar a conta. O procedimento depende de onde os dados estão guardados.",
    conteudo: `
      <div class="contato">
        <p>${contato("Excluir dados sem encerrar minha conta", "Pedir a exclusão de dados por e-mail")}</p>
        <p>Envie para <strong>${email}</strong> o nome do app e o tipo de registro que deseja apagar. Se for útil, informe o período. Não inclua senhas, dados de pagamento ou detalhes sensíveis.</p>
      </div>
      <h2>Apagar registros da conta ou do suporte</h2>
      <p>Para apagar parte do histórico sincronizado ou mensagens enviadas ao suporte, use o e-mail associado à conta ou ao atendimento. Indique que deseja manter o cadastro. Se o app permitir a exclusão direta, você também pode abrir o registro e usar a opção de apagar.</p>
      <p>Após confirmar a titularidade, informaremos o andamento, o prazo e quais registros podem ser excluídos. Se algum registro precisar ficar guardado por obrigação legal, prevenção de fraude ou exercício de direitos, explicaremos o motivo e o prazo aplicável. O acesso a esses dados fica restrito.</p>
      <h2>Apagar dados locais no Android</h2>
      <p>Em apps sem conta, os dados guardados apenas no aparelho não podem ser removidos à distância. Para apagar um único item, use a opção de exclusão do próprio app, quando disponível.</p>
      <p><strong>Atenção.</strong> Limpar o armazenamento apaga todos os dados locais do aplicativo, inclusive configurações e possíveis saldos, itens e progresso sem sincronização. A operação pode ser irreversível.</p>
      <ol>
        <li>Abra <strong>Configurações</strong> no aparelho e selecione <strong>Apps</strong> ou <strong>Aplicativos</strong>.</li>
        <li>Escolha o aplicativo e abra <strong>Armazenamento</strong> ou <strong>Armazenamento e cache</strong>.</li>
        <li>Toque em <strong>Limpar armazenamento</strong> ou <strong>Limpar dados</strong> e confirme. Limpar apenas o cache mantém os registros.</li>
      </ol>
      <p>Os nomes dos menus variam conforme o aparelho. Remova separadamente arquivos exportados e backups que tiver criado. Dados sincronizados podem voltar quando você entrar na conta novamente.</p>
      <h2>Quer apagar a conta inteira?</h2>
      <p>Para remover também o cadastro e os dados vinculados a ele, <a href="/excluir-conta">solicite a exclusão da conta</a>.</p>`,
  });
}
