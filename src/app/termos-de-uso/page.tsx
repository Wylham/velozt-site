import type { Metadata } from "next";
import type { ReactNode } from "react";
import { LegalPage } from "@/components/ui/LegalPage";
import { SiteLink } from "@/components/ui/SiteLink";
import { site } from "@/config/site";

export const metadata: Metadata = { title: "Termos de uso" };

function Heading({ children }: { children: ReactNode }) {
  return <h2 className="pt-6 text-xl font-semibold text-ink">{children}</h2>;
}

const link = "font-medium text-brand-600 underline underline-offset-2 hover:text-brand-700";

export default function Page() {
  return (
    <LegalPage title="Termos de uso">
      <p className="text-[15px] text-ink-mute">Última atualização em 19 de dezembro de 2026.</p>

      <Heading>1. Quem somos</Heading>
      <p>
        A empresa {site.operator.name} opera o site https://veloztapp.com.br sob a marca Velozt. Seu CNPJ é{" "}
        {site.operator.cnpj} e seu endereço cadastral é {site.operator.address}.
      </p>

      <Heading>2. Alcance destes Termos</Heading>
      <p>
        Estes Termos regem o uso do site institucional da Velozt e de seus conteúdos, como páginas, blog e formulários.
        A{" "}
        <SiteLink href="/politica-de-privacidade" className={link}>
          Política de Privacidade
        </SiteLink>{" "}
        explica como tratamos os dados pessoais no site e no atendimento das solicitações recebidas.
      </p>
      <p>
        O uso da plataforma Velozt, que inclui o sistema de PDV e gestão, é regido pelo contrato firmado na contratação.
      </p>

      <Heading>3. Informações do site</Heading>
      <p>
        Preços, planos e funcionalidades podem ser atualizados para ofertas futuras. Permanecem válidas as condições
        contratadas e as ofertas que vinculam a Velozt nos termos da legislação aplicável. As telas e imagens do
        sistema mostradas aqui são ilustrativas.
      </p>
      <p>
        Os artigos do blog trazem orientações gerais sobre a gestão de Food Service e não substituem a orientação de um
        contador, advogado ou outro profissional.
      </p>

      <Heading>4. Formulários e contato</Heading>
      <p>
        Ao solicitar uma demonstração ou entrar em contato, forneça informações corretas. A Velozt usa os dados de
        contato fornecidos para responder ao seu pedido e, quando for o caso, agendar a demonstração pelo e-mail,
        telefone ou WhatsApp.
      </p>

      <Heading>5. Uso permitido</Heading>
      <p>Ao usar o site, você se compromete a não:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>tentar acessar áreas restritas, sistemas ou dados sem autorização;</li>
        <li>enviar conteúdo ilícito, ofensivo, spam ou código malicioso pelos formulários;</li>
        <li>copiar ou extrair o conteúdo do site de forma automatizada ou para fins comerciais sem autorização;</li>
        <li>usar o site de forma que prejudique o seu funcionamento ou outros usuários.</li>
      </ul>

      <Heading>6. Propriedade intelectual</Heading>
      <p>
        A marca Velozt, o logotipo, os textos, as imagens, as telas do sistema e o layout do site pertencem à Velozt ou a
        seus licenciadores e são protegidos pela legislação brasileira. Nenhum uso deste site concede licença sobre eles.
        Marcas de terceiros mencionadas no site, como parceiros e integrações, pertencem aos seus respectivos titulares.
      </p>

      <Heading>7. Links para sites de terceiros</Heading>
      <p>
        O site pode conter links para serviços de terceiros, como WhatsApp e Instagram. Esses serviços têm termos e
        políticas próprios, pelos quais a Velozt não responde. Recomendamos ler essas políticas antes de compartilhar
        dados com eles.
      </p>

      <Heading>8. Disponibilidade e responsabilidade</Heading>
      <p>
        Buscamos manter o site disponível e atualizado, mas ele pode passar por interrupções, manutenções ou alterações,
        e pode ser suspenso ou encerrado, no todo ou em parte. Na extensão permitida pela lei, a Velozt não se
        responsabiliza por danos decorrentes da indisponibilidade do site ou de decisões tomadas apenas com base em seu
        conteúdo informativo.
      </p>

      <Heading>9. Alterações destes Termos</Heading>
      <p>
        A versão vigente destes Termos fica disponível nesta página com a data da última atualização. Quando a lei
        exigir comunicação ou concordância com uma alteração, seguiremos o procedimento aplicável.
      </p>

      <Heading>10. Lei aplicável e foro</Heading>
      <p>
        Estes Termos seguem a legislação brasileira. Fica eleito o foro da comarca de Rio Verde (GO) para os conflitos
        relacionados a estes Termos, quando a eleição de foro for admitida pela legislação. Ficam preservados os
        direitos do consumidor de recorrer ao foro que a lei lhe assegura.
      </p>

      <Heading>11. Contato</Heading>
      <p>
        Dúvidas sobre estes Termos podem ser enviadas para{" "}
        <a href={`mailto:${site.contact.email}`} className={`${link} break-all`}>
          {site.contact.email}
        </a>
        .
      </p>
    </LegalPage>
  );
}
