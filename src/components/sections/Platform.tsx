import { Container } from "@/components/ui/Container";
import { Ecosystem } from "@/components/mockups/Ecosystem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepCards, type Step } from "@/components/ui/StepCards";

// Mesmo ícone das páginas de solução para o mesmo assunto: mesa no salão, sineta na produção.
const steps: Step[] = [
  {
    icon: "mesa",
    title: "Atendimento",
    text: "Mesas organizadas no salão, cada uma com a sua conta",
  },
  {
    icon: "comanda",
    title: "Pedidos",
    text: "Lançamento com observações e modificadores",
  },
  {
    icon: "pedido",
    title: "Produção",
    text: "Envio por setor: cozinha, bar e chapa",
  },
  {
    icon: "pagamento",
    title: "Pagamentos",
    text: "Divisão de contas e diferentes formas de pagamento",
  },
];

export function Platform() {
  return (
    <section id="plataforma" aria-labelledby="plataforma-titulo" className="bg-mist py-24 lg:py-32">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
          <SectionHeading id="plataforma-titulo" className="lg:order-2" title={<>Operação conectada, <em>gestão organizada</em></>}>
            A Velozt reúne a operação e a gestão do Food Service em uma única plataforma. Do atendimento ao fechamento
            do caixa, do estoque ao financeiro, tenha mais visibilidade e controle sobre o seu estabelecimento.
          </SectionHeading>
          <Ecosystem className="-mx-4 sm:mx-0 lg:order-1" />
        </div>

        {/* A sequência da operação, numerada como os passos da AbacatePay: os números fazem o papel das setas. */}
        <StepCards steps={steps} wideFrom="lg" hover borderless className="mt-12 lg:mt-16" />
      </Container>
    </section>
  );
}
