import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Política de privacidade" };

const heading = "pt-6 text-xl font-semibold text-ink";
const list = "list-disc space-y-2 pl-6";
const link = "break-words font-medium text-brand-600 underline underline-offset-2 hover:text-brand-700";

export default function Page() {
  return (
    <LegalPage title="Política de Privacidade — Velozt">
      <p className="text-[15px] text-ink-mute">
        Vigência a partir de dezembro de 2026. Última atualização em 19 de dezembro de 2026.
      </p>

      <h2 className={heading}>1. Quem controla seus dados</h2>
      <p>
        A empresa {site.operator.name} opera o site https://veloztapp.com.br sob a marca Velozt e é a controladora dos
        dados tratados conforme esta Política. Seu CNPJ é {site.operator.cnpj} e seu endereço cadastral é{" "}
        {site.operator.address}.
      </p>
      <p>
        Esta Política cobre a navegação no site institucional, os pedidos de demonstração e os contatos com a Velozt
        pelos canais indicados no site. O tratamento de dados no uso da plataforma de PDV e gestão está fora deste
        escopo.
      </p>

      <h2 className={heading}>2. Quais dados usamos</h2>
      <ul className={list}>
        <li>
          <strong>Formulário de demonstração.</strong> Pedimos nome, nome do restaurante e e-mail para identificar e
          responder ao pedido. O telefone e a mensagem são opcionais.
        </li>
        <li>
          <strong>Contato por e-mail ou WhatsApp.</strong> Recebemos os dados de contato e o conteúdo da mensagem que
          você envia pelo canal escolhido.
        </li>
        <li>
          <strong>Navegação.</strong> A hospedagem recebe dados técnicos da conexão, como o endereço IP e as páginas
          solicitadas, para disponibilizar o site. Registros técnicos podem ser usados para segurança e diagnóstico
          de falhas.
        </li>
      </ul>
      <p>
        Informe somente o que for necessário para seu pedido. Evite inserir dados sensíveis ou dados de terceiros
        no campo de mensagem.
      </p>

      <h2 className={heading}>3. Para que usamos os dados</h2>
      <ul className={list}>
        <li>
          Respondemos ao seu contato e agendamos a demonstração pelo e-mail informado. Se você fornecer telefone,
          também podemos responder por ligação ou WhatsApp.
        </li>
        <li>
          Usamos dados técnicos para disponibilizar o site, diagnosticar falhas e proteger seu funcionamento.
        </li>
        <li>
          Quando necessário, tratamos dados para cumprir obrigações legais ou exercer direitos em processos
          judiciais, administrativos ou arbitrais.
        </li>
      </ul>
      <p>
        Quando o contato fizer parte de uma etapa anterior à contratação solicitada por você, o tratamento pode se
        basear nos procedimentos preliminares a contrato. Para responder a outros pedidos e manter o site disponível
        e seguro, podemos nos basear no legítimo interesse, observados a necessidade do tratamento e seus direitos.
        Quando uma finalidade depender de consentimento, vamos solicitá-lo de forma específica e você poderá
        revogá-lo pelo canal de privacidade.
      </p>

      <h2 className={heading}>4. Prestadores de serviços e transferências internacionais</h2>
      <p>
        O formulário envia os dados diretamente ao Web3Forms, prestador que processa e encaminha as solicitações
        ao e-mail da Velozt. A operação do site e do atendimento também envolve serviços de hospedagem e de e-mail,
        conforme necessário para disponibilizar as páginas e receber ou responder às mensagens.
      </p>
      <p>
        O Web3Forms informa que opera a partir da Índia, que tem servidores nos Estados Unidos e que seus
        fornecedores de infraestrutura podem tratar dados em outras regiões. Por isso, o envio do formulário
        pode envolver tratamento fora do Brasil. Para solicitar informações sobre as transferências aplicáveis
        à sua solicitação, use o canal de privacidade indicado nesta página. Saiba mais na{" "}
        <a href="https://web3forms.com/privacy" className={link}>
          política do Web3Forms
        </a>
        .
      </p>
      <p>
        Ao abrir um link para WhatsApp ou redes sociais, você passa a usar um serviço externo. A plataforma
        escolhida trata os dados dessa interação segundo sua própria política de privacidade.
      </p>

      <h2 className={heading}>5. Cookies e publicidade</h2>
      <p>
        Na configuração atual do site institucional, a Velozt não utiliza cookies de publicidade, pixels de
        remarketing ou tecnologias de geolocalização para acompanhar a navegação.
      </p>

      <h2 className={heading}>6. Por quanto tempo mantemos os dados</h2>
      <p>
        O tempo de guarda das informações de contato depende do período necessário para responder e acompanhar
        sua solicitação. Registros técnicos podem ser mantidos pelo tempo necessário às finalidades de segurança
        e diagnóstico. A guarda após essas finalidades fica limitada às situações permitidas por lei, como o
        cumprimento de obrigações legais ou a defesa de direitos.
      </p>

      <h2 className={heading}>7. Seus direitos e nosso canal de privacidade</h2>
      <p>
        Conforme a Lei Geral de Proteção de Dados Pessoais (LGPD), você pode confirmar se tratamos seus dados,
        acessá-los e solicitar a correção de informações incompletas, inexatas ou desatualizadas. Você também pode
        solicitar, quando aplicável, a anonimização, o bloqueio ou a eliminação de dados desnecessários, excessivos
        ou tratados irregularmente, além da portabilidade e de informações sobre o compartilhamento.
      </p>
      <p>
        Quando o tratamento se basear no consentimento, você pode obter informações sobre a possibilidade de
        recusá-lo e suas consequências, revogá-lo e solicitar a eliminação dos dados nas hipóteses previstas
        em lei. Você também pode se opor ao tratamento feito sem consentimento quando houver descumprimento da
        LGPD e apresentar petição à Autoridade Nacional de Proteção de Dados (ANPD).
      </p>
      <p>
        Para exercer seus direitos ou tirar dúvidas, escreva para{" "}
        <a href={`mailto:${site.contact.email}`} className={link}>
          {site.contact.email}
        </a>
        . Podemos pedir as informações necessárias para confirmar sua identidade antes de atender ao pedido.
      </p>

      <h2 className={heading}>8. Atualizações desta Política</h2>
      <p>
        Publicamos a versão atualizada nesta página com a data da revisão. Quando a LGPD exigir comunicação
        destacada sobre uma mudança ou nova manifestação de consentimento, seguiremos o procedimento aplicável.
      </p>
    </LegalPage>
  );
}
