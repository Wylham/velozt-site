import { BarChart3, ChefHat, CreditCard, LayoutGrid, type LucideIcon } from "lucide-react";
import type { ScreenKey } from "@/components/mockups/screens";
import type { JourneyVisualKey } from "@/components/solutions/visuals";
import type { Icon3DName } from "@/lib/icons-3d";

/** Título de seção; o trecho em `emphasis` leva a cor da marca. */
type Heading = { title: string; emphasis?: string; text?: string };

/** Conteúdo das seções da página de uma solução, abaixo do topo. Cada texto cabe em uma ou duas frases. */
export type SolutionDetail = {
  /** Tela do produto com marcadores numerados; a ordem dos pontos segue a dos marcadores. */
  overview: Heading & { points: { title: string; text: string }[] };
  /** Um atendimento contado em etapas, cada uma com uma ilustração própria. */
  journey: Heading & { steps: { title: string; text: string; visual: JourneyVisualKey }[] };
  /** Para onde a informação segue depois desta solução. */
  flow: Heading & { steps: { slug: string; text: string }[]; also: string };
};

export type Solution = {
  slug: string;
  eyebrow: string;
  navLabel: string;
  title: string;
  description: string;
  icon: LucideIcon;
  /** Ícone 3D que representa a solução no fluxo entre as áreas. */
  icon3d: Icon3DName;
  screen: ScreenKey;
  imageFile: string;
  imageAlt: string;
  detail: SolutionDetail;
  faqs: { q: string; a: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "salao-e-mesas",
    eyebrow: "Atendimento presencial",
    navLabel: "Salão e mesas",
    title: "Um salão mais fluido, da primeira mesa à conta final",
    description: "Organize mesas, contas e atendimento para sua equipe trabalhar com ritmo e segurança.",
    icon: LayoutGrid,
    icon3d: "mesa",
    screen: "mesas",
    imageFile: "salao-e-comandas.jpg",
    imageAlt: "Equipe atendendo mesas em restaurante",
    detail: {
      overview: {
        title: "O salão inteiro em uma tela",
        emphasis: "em uma tela",
        text: "Garçons, gerente e caixa olham para o mesmo mapa, sem ninguém precisar perguntar pelo salão.",
        points: [
          { title: "Status de cada mesa", text: "Ocupada ou em pré-conta, visível de relance." },
          { title: "Itens e consumo", text: "Quantos itens a mesa já pediu e quanto consumiu." },
          { title: "Conta da mesa", text: "Toque na mesa e veja o responsável, as pessoas, o tempo de ocupação e os itens." },
          { title: "Ações à mão", text: "Lançamento, transferência e pré-conta a um toque." },
        ],
      },
      journey: {
        title: "Uma mesa, do pedido à conta",
        emphasis: "do pedido à conta",
        text: "A mesa 4 em um almoço comum: duas pessoas, uma conta e a divisão na hora de pagar.",
        steps: [
          {
            title: "A mesa aberta em um toque",
            text: "Carla e Rafael sentam na mesa 4. O garçom abre a mesa pelo número e lança os pedidos dos dois na mesma conta.",
            visual: "conta-da-mesa",
          },
          {
            title: "Mudanças sem refazer o pedido",
            text: "Rafael encontra amigos na mesa 7 e leva um dos chopes. O item muda de mesa em poucos toques, com registro de quem fez a troca.",
            visual: "transferencia",
          },
          {
            title: "Conta conferida antes do caixa",
            text: "A pré-conta sai para a mesa conferir. No caixa, a conta se divide em partes iguais ou no valor que cada um quiser pagar.",
            visual: "pre-conta",
          },
        ],
      },
      flow: {
        title: "O que começa no salão segue pela operação",
        emphasis: "segue pela operação",
        text: "O mesmo lançamento alimenta produção, caixa e gestão, sem digitar nada duas vezes.",
        steps: [
          { slug: "salao-e-mesas", text: "O pedido é lançado na conta da mesa." },
          { slug: "pedidos-e-producao", text: "Os itens seguem para cozinha, bar ou chapa." },
          { slug: "caixa-e-pagamentos", text: "O consumo chega pronto para dividir e receber." },
          { slug: "gestao-e-relatorios", text: "Vendas e cancelamentos entram nos relatórios." },
        ],
        also: "Na mesma base, a operação também alimenta",
      },
    },
    faqs: [
      {
        q: "Como cada pessoa da mesa paga a sua parte?",
        a: "A mesa tem uma conta só, e a divisão acontece no pagamento: em partes iguais ou no valor que cada um quiser pagar, cada parte na sua forma de pagamento.",
      },
      {
        q: "É possível transferir a mesa ou apenas um item?",
        a: "Sim. A mesa inteira muda de número, ou um item vai para outra mesa, sem refazer o pedido. Cada transferência fica registrada.",
      },
      {
        q: "O garçom pode lançar pedidos pelo celular ou tablet?",
        a: "Sim. A Velozt funciona em computadores, tablets e celulares, então o pedido é lançado ali mesmo, na mesa. Os equipamentos ficam por conta do estabelecimento.",
      },
      {
        q: "Funciona para bar e balcão, onde o cliente não fica em uma mesa?",
        a: "Sim. Além das mesas, há o PDV de balcão e o cartão de consumo (cartão comanda), que guarda o consumo do cliente até o pagamento.",
      },
    ],
  },
  {
    slug: "pedidos-e-producao",
    eyebrow: "Operação de cozinha",
    navLabel: "Pedidos e produção",
    title: "Do pedido à produção, cada detalhe chega ao setor certo",
    description: "Conecte atendimento, cozinha, bar e chapa com pedidos organizados e observações preservadas.",
    icon: ChefHat,
    icon3d: "pedido",
    screen: "pedidos",
    imageFile: "pedidos-e-producao.jpg",
    imageAlt: "Cozinha profissional em operação",
    detail: {
      overview: {
        title: "Um lançamento pensado para quem está no salão",
        emphasis: "quem está no salão",
        text: "O garçom encontra o produto, monta o item do jeito que o cliente pediu e envia. O resto é com o sistema.",
        points: [
          { title: "Busca e categorias", text: "Pelo nome ou pelas categorias, na ordem do cardápio." },
          { title: "Setor em cada produto", text: "Cada item já sabe se vai para cozinha, bar ou chapa." },
          { title: "Observações no item", text: "O “sem cebola” fica no próprio item, não em um recado à parte." },
          { title: "Impressão por setor", text: "Um toque e cada setor recebe só a sua parte." },
        ],
      },
      journey: {
        title: "Um pedido, do salão à produção",
        emphasis: "do salão à produção",
        text: "O pedido do Rafael, na mesa 4: hambúrguer com observação, batata e dois chopes.",
        steps: [
          {
            title: "O pedido sai completo do salão",
            text: "Sem cebola e bem passado: a observação vai no próprio item, junto com a variação e os adicionais.",
            visual: "item-completo",
          },
          {
            title: "Cada setor recebe só a sua parte",
            text: "Um envio só. Hambúrguer e batata saem na chapa, os chopes no bar, com mesa, garçom e observações no ticket.",
            visual: "tickets-por-setor",
          },
          {
            title: "Mudanças ficam registradas",
            text: "Rafael desiste de um chope. O cancelamento pode exigir o gerente e fica registrado com quem pediu e quem autorizou.",
            visual: "cancelamento",
          },
        ],
      },
      flow: {
        title: "Da mesa à conta, passando pela produção",
        emphasis: "passando pela produção",
        text: "O pedido sai da mesa e segue para a conta e os relatórios, sem ser lançado duas vezes.",
        steps: [
          { slug: "salao-e-mesas", text: "O pedido nasce na conta da mesa." },
          { slug: "pedidos-e-producao", text: "Os itens se dividem entre cozinha, bar e chapa." },
          { slug: "caixa-e-pagamentos", text: "O que foi pedido já está na conta da mesa." },
          { slug: "gestao-e-relatorios", text: "Vendas e cancelamentos entram nos relatórios." },
        ],
        also: "Na mesma base, a produção também alimenta",
      },
    },
    faqs: [
      {
        q: "Como observações e adicionais chegam à produção?",
        a: "Eles seguem no próprio item do pedido e saem impressos no ticket do setor, sem depender de recados paralelos.",
      },
      {
        q: "O pedido pode ser separado por setor?",
        a: "Sim. Cada produto fica ligado ao seu setor, como cozinha, bar ou chapa, e cada um recebe só o que precisa produzir.",
      },
      {
        q: "Posso cadastrar variações, adicionais e combos?",
        a: "Sim. O cardápio aceita categorias, preços e variações, adicionais e modificadores, além de combos.",
      },
      {
        q: "Preciso de uma impressora em cada setor?",
        a: "Cada área que recebe pedidos (cozinha, bar ou chapa) costuma ter a sua impressora. Os equipamentos ficam por conta do estabelecimento.",
      },
    ],
  },
  {
    slug: "caixa-e-pagamentos",
    eyebrow: "Fechamento sem fricção",
    navLabel: "Caixa e pagamentos",
    title: "Feche cada conta com clareza e do jeito que o cliente precisa",
    description: "Divida contas, registre diferentes formas de pagamento e acompanhe o caixa com mais controle.",
    icon: CreditCard,
    icon3d: "caixa",
    screen: "pagamentos",
    imageFile: "caixa-e-pagamentos.jpg",
    imageAlt: "Atendimento de caixa em restaurante",
    detail: {
      overview: {
        title: "Fechar a conta sem fazer conta",
        emphasis: "sem fazer conta",
        text: "Pré-conta, divisão, troco e desconto lado a lado, para fechar a mesa com segurança.",
        points: [
          { title: "Pré-conta da mesa", text: "Todo o consumo, item por item, com o total." },
          { title: "Divisão em partes", text: "Partes iguais ou valores livres, cada uma com a sua forma de pagamento." },
          { title: "Troco calculado", text: "Informe o valor recebido e o troco aparece na hora." },
          { title: "Desconto na conta", text: "Em % ou em reais, com o limite de cada cargo." },
        ],
      },
      journey: {
        title: "Uma conta, da pré-conta ao fechamento do turno",
        emphasis: "ao fechamento do turno",
        text: "A mesa 9: três amigos, uma conta de R$ 206,00 e três formas de pagamento.",
        steps: [
          {
            title: "A divisão que a mesa pedir",
            text: "O grupo confere a pré-conta e o caixa divide o total em três partes iguais.",
            visual: "divisao",
          },
          {
            title: "Cada parte com a sua forma de pagamento",
            text: "PIX, dinheiro e crédito. No dinheiro, o troco aparece na hora, e a tela mostra quanto falta.",
            visual: "pagamento-fracionado",
          },
          {
            title: "Tudo cai no caixa do turno",
            text: "Recebimentos, sangrias e suprimentos entram no turno. No fechamento, o operador conta o dinheiro antes de ver o esperado.",
            visual: "fechamento-turno",
          },
        ],
      },
      flow: {
        title: "O fim do atendimento é o começo da gestão",
        emphasis: "o começo da gestão",
        text: "O caixa recebe o que veio do salão e da produção e entrega os números do dia já organizados.",
        steps: [
          { slug: "salao-e-mesas", text: "A conta da mesa chega pronta para dividir." },
          { slug: "pedidos-e-producao", text: "Tudo o que foi pedido já está na conta da mesa." },
          { slug: "caixa-e-pagamentos", text: "Cada pagamento é registrado com a sua forma." },
          { slug: "gestao-e-relatorios", text: "Recebimentos e descontos entram nos relatórios." },
        ],
        also: "Os recebimentos também alimentam",
      },
    },
    faqs: [
      {
        q: "Como funciona a divisão de conta?",
        a: "Divida a conta em partes iguais ou em valores livres até quitar, cada parte na sua forma de pagamento: PIX, cartão, dinheiro ou cortesia, com autorização.",
      },
      {
        q: "Consigo controlar abertura, sangrias e suprimentos?",
        a: "Sim. Fundo de troco, abertura, sangrias, suprimentos e fechamento ficam no histórico do turno, prontos para a conferência.",
      },
      {
        q: "A Velozt se integra à maquininha de cartão?",
        a: "Sim, pela integração TEF, contratada à parte. O pagamento no cartão sai integrado ao PDV, sem digitar o valor de novo.",
      },
      {
        q: "Consigo emitir nota fiscal?",
        a: "Sim. A Velozt emite NFC-e e NF-e e também atende o MEI. O emissor fiscal é contratado à parte, conforme o volume de notas do mês.",
      },
    ],
  },
  {
    slug: "gestao-e-relatorios",
    eyebrow: "Decisões com contexto",
    navLabel: "Gestão e relatórios",
    title: "Transforme a rotina do restaurante em decisões mais seguras",
    description: "Acompanhe vendas, operação e movimentações para enxergar o que está funcionando no seu negócio.",
    icon: BarChart3,
    icon3d: "dashboard",
    screen: "relatorios",
    imageFile: "gestao-e-relatorios.jpg",
    imageAlt: "Gestor analisando indicadores de restaurante",
    detail: {
      overview: {
        title: "O desempenho da casa, sem montar planilha",
        emphasis: "sem montar planilha",
        text: "Escolha o período e leia o resultado do que a operação registrou ao longo do dia.",
        points: [
          { title: "Vendas por período", text: "Hoje, sete dias ou o mês, para ver a tendência." },
          { title: "Formas de pagamento", text: "Quanto entrou em PIX, cartão e dinheiro." },
          { title: "Produtos e operadores", text: "O que mais vende e quanto cada operador vendeu." },
          { title: "Cancelamentos e descontos", text: "As exceções do dia, com valor e autorização." },
        ],
      },
      journey: {
        title: "Um dia de operação, visto pela gestão",
        emphasis: "visto pela gestão",
        text: "O que salão, produção e caixa registraram, do ponto de vista de quem cuida do negócio.",
        steps: [
          {
            title: "O dia inteiro em um painel",
            text: "Vendas, pessoas atendidas, ticket médio e o que está em aberto, com a semana ao lado para comparar.",
            visual: "painel-do-dia",
          },
          {
            title: "O que vendeu e quem vendeu",
            text: "As vendas por produto mostram o que puxa o faturamento; as vendas por operador, o turno de cada pessoa.",
            visual: "produtos-e-operadores",
          },
          {
            title: "Exceções com nome e horário",
            text: "Cada cancelamento e desconto aparece com horário, valor, quem fez e quem autorizou.",
            visual: "excecoes",
          },
        ],
      },
      flow: {
        title: "Os números já chegam prontos",
        emphasis: "chegam prontos",
        text: "Cada área registra o que faz enquanto trabalha. Os relatórios só reúnem.",
        steps: [
          { slug: "salao-e-mesas", text: "Cada conta fechada vira uma venda." },
          { slug: "pedidos-e-producao", text: "Produtos vendidos e cancelamentos." },
          { slug: "caixa-e-pagamentos", text: "Recebimentos, descontos e caixa." },
          { slug: "gestao-e-relatorios", text: "Tudo reunido, sem planilha paralela." },
        ],
        also: "Na mesma base, completam a visão do negócio",
      },
    },
    faqs: [
      {
        q: "Quais informações posso acompanhar nos relatórios?",
        a: "Vendas por período, produto e operador, formas de pagamento, descontos, cancelamentos e movimentações de caixa.",
      },
      {
        q: "Consigo comparar a atuação de operadores e turnos?",
        a: "Sim. As vendas por operador mostram o turno de cada pessoa e deixam a conferência mais objetiva.",
      },
      {
        q: "Os relatórios mostram o custo dos pratos?",
        a: "Com o estoque completo, sim: a ficha técnica e o CMV mostram o custo de cada prato. Ele vem incluso nos planos Prato principal e Menu premium, e pode ser contratado à parte no Entrada.",
      },
      {
        q: "A gestão também considera estoque, financeiro e fiscal?",
        a: "Sim. A rotina da operação alimenta, na mesma base, o controle de estoque, o financeiro e as obrigações fiscais.",
      },
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}
