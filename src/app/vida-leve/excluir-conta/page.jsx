import styles from "./page.module.css";

const EMAIL = "devmobile@saulopavanello.com.br";
const SUBJECT = "Excluir minha conta do Vida Leve";

export const metadata = {
  title: "Excluir conta e dados – Vida Leve",
  description:
    "Como pedir a exclusão da sua conta e dos seus dados no app Vida Leve, de Saulo Pavanello.",
  alternates: {
    canonical: "/vida-leve/excluir-conta",
  },
};

export default function ExcluirContaVidaLeve() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <header>
          <div className={styles.app}>Vida Leve · Saulo Pavanello</div>
          <h1>Como excluir sua conta e seus dados do Vida Leve</h1>
          <p className={styles.lead}>
            Você pode pedir a exclusão da sua conta do app Vida Leve e de todos
            os dados ligados a ela a qualquer momento, sem custo.
          </p>
        </header>

        <h2>Como pedir a exclusão</h2>
        <div className={styles.box}>
          <p>
            Envie um e-mail para{" "}
            <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(SUBJECT)}`}>
              {EMAIL}
            </a>{" "}
            com o assunto <strong>&quot;{SUBJECT}&quot;</strong>.
          </p>
          <ol>
            <li>
              Envie o pedido do mesmo e-mail que você usa para entrar no Vida
              Leve.
            </li>
            <li>Vamos responder confirmando o recebimento do pedido.</li>
            <li>
              A conta e os dados são excluídos em até 30 dias, e você recebe um
              aviso quando terminar.
            </li>
          </ol>
        </div>
        <p>
          Se quiser apagar só parte dos dados, como o histórico de refeições, e
          manter a conta, diga isso no e-mail.
        </p>

        <h2>O que é excluído</h2>
        <ul>
          <li>Sua conta: nome, e-mail e senha.</li>
          <li>
            Os registros salvos nos nossos servidores: refeições, bebidas,
            treinos, programas e o plano de treino personalizado.
          </li>
          <li>O vínculo da sua conta com a assinatura Vida Leve Pro.</li>
        </ul>

        <h2>O que pode ser mantido</h2>
        <ul>
          <li>
            Registros de compra da assinatura, pelo tempo que a lei exigir para
            fins fiscais e de prevenção a fraudes. Eles ficam guardados de
            forma restrita e não são usados para mais nada.
          </li>
          <li>
            Os dados salvos só no seu celular, como água, sono e passos, ficam
            no aparelho até você desinstalar o app ou limpar os dados dele nas
            configurações do Android.
          </li>
        </ul>

        <div className={styles.notice}>
          <p>
            <strong>Tem assinatura ativa?</strong> Excluir a conta não cancela a
            cobrança. Cancele antes na Google Play: abra o app Play Store, toque
            na sua foto, depois em{" "}
            <strong>Pagamentos e assinaturas › Assinaturas</strong>, escolha
            Vida Leve e toque em <strong>Cancelar assinatura</strong>.
          </p>
        </div>

        <footer className={styles.footer}>
          <p>
            Vida Leve é um app de Saulo Pavanello, disponível no Google Play.
            <br />
            Dúvidas sobre seus dados: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
