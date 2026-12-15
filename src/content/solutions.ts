import { BarChart3, ChefHat, CreditCard, LayoutGrid, MonitorSmartphone, ScanEye, TrendingUp, Wallet, type LucideIcon } from "lucide-react";
import type { ScreenKey } from "@/components/mockups/screens";
import type { JourneyVisualKey } from "@/components/solutions/visuals";

/** Título de seção; o trecho em `emphasis` leva a cor da marca. */
type Heading = { title: string; emphasis?: string; text?: string };

/** Conteúdo das seções da página de uma solução, abaixo do topo. */
export type SolutionDetail = {
  /** Tela do produto com marcadores numerados; a ordem dos pontos segue a dos marcadores. */
  overview: Heading & { points: { title: string; text: string }[] };
  /** Um atendimento contado em etapas, cada uma com uma ilustração própria. */
  journey: Heading & { steps: { title: string; text: string; visual: JourneyVisualKey }[] };
  scenarios: Heading & { items: { situation: string; answer: string }[] };
  roles: Heading & { items: { role: string; icon: LucideIcon; summary: string; points: string[] }[] };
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
  screen: ScreenKey;
  imageFile: string;
  imageAlt: string;
  detail: SolutionDetail;
  faqs: { q: string; a: string }[];
};

export const solutions: Solution[] = [
  {
    slug: "salao-e-comandas",
    eyebrow: "Atendimento presencial",
    navLabel: "Salão e comandas",
    title: "Um salão mais fluido, da primeira mesa à conta final",
    description: "Organize mesas, comandas e atendimento para sua equipe trabalhar com ritmo e segurança.",
    icon: LayoutGrid,
    screen: "mesas",
    imageFile: "salao-e-comandas.jpg",
    imageAlt: "Equipe atendendo mesas em restaurante",
    detail: {
      overview: {
        title: "O salão inteiro em uma tela",
        emphasis: "em uma tela",
        text: "Garçons, gerente e caixa olham para o mesmo mapa. Cada mesa mostra o que está acontecendo nela, sem ninguém precisar perguntar pelo salão.",
        points: [
          {
            title: "Status de cada mesa",
            text: "Livre, ocupada ou em pré-conta, em cores que se leem de relance, mesmo no horário de pico.",
          },
          {
            title: "Tempo e consumo",
            text: "Quantas comandas estão abertas, há quanto tempo e quanto a mesa já consumiu até agora.",
          },
          {
            title: "Comandas da mesa",
            text: "Ao tocar em uma mesa, aparecem as comandas abertas, com a quantidade de itens e o subtotal de cada uma.",
          },
          {
            title: "Ações à mão",
            text: "Nova comanda, transferência e pré-conta a um toque, sem sair do mapa.",
          },
        ],
      },
      journey: {
        title: "Uma mesa, do pedido à conta",
        emphasis: "do pedido à conta",
        text: "Acompanhe a mesa 4 em um almoço comum: duas pessoas, consumo separado e uma mudança no meio do caminho.",
        steps: [
          {
            title: "Uma comanda para cada pessoa",
            text: "Carla e Rafael sentam juntos, mas cada um paga o seu. O garçom abre duas comandas na mesma mesa e lança cada pedido no lugar certo desde o início. A mesa soma tudo; as comandas guardam o que é de cada um.",
            visual: "comandas-individuais",
          },
          {
            title: "Mudanças sem refazer o pedido",
            text: "Na metade do almoço, Carla decide pagar um dos chopes do Rafael. O item muda de comanda em poucos toques, e o registro mostra quem fez a transferência, quando e de onde o item saiu. O mesmo vale para a comanda inteira, quando o cliente troca de mesa.",
            visual: "transferencia",
          },
          {
            title: "Conta conferida antes do caixa",
            text: "Quando chega a hora de pagar, sai a pré-conta de cada comanda para o cliente conferir na mesa. No caixa, o consumo já está separado por pessoa, pronto para receber, sem ninguém refazer conta.",
            visual: "pre-conta",
          },
        ],
      },
      scenarios: {
        title: "Situações que todo salão conhece",
        emphasis: "todo salão conhece",
        text: "O atendimento raramente segue o roteiro. Veja como a Velozt acompanha os imprevistos mais comuns.",
        items: [
          {
            situation: "Um grupo de oito pessoas quer pagar separado.",
            answer: "Abra uma comanda por pessoa, ou por casal, na mesma mesa. Na hora de fechar, cada conta já está pronta e ninguém precisa refazer as contas.",
          },
          {
            situation: "O casal pede para trocar de mesa, com pedidos já lançados.",
            answer: "Transfira a comanda inteira para a nova mesa. Os itens e as observações vão junto, e o mapa passa a mostrar o casal no novo lugar.",
          },
          {
            situation: "Um item foi lançado na comanda errada.",
            answer: "Mova só aquele item para a comanda certa. A correção fica registrada, e a conferência do fim do turno não vira investigação.",
          },
          {
            situation: "Um cliente consome no balcão ou circula pelo bar, sem mesa.",
            answer: "Com o cartão de consumo, o cartão comanda, cada cliente recebe um cartão e o consumo é lançado nele até o pagamento.",
          },
          {
            situation: "No pico, ninguém sabe qual mesa está esperando há mais tempo.",
            answer: "O mapa mostra há quanto tempo cada mesa tem comanda aberta. A equipe prioriza o atendimento olhando a tela, não o relógio.",
          },
          {
            situation: "Alguém precisa cancelar um item já lançado.",
            answer: "O cancelamento pode exigir a autorização de um gerente e fica identificado no registro do dia, com quem pediu e quem autorizou.",
          },
        ],
      },
      roles: {
        title: "Cada função vê o que precisa",
        emphasis: "o que precisa",
        text: "Os acessos seguem o papel de cada pessoa na equipe, e todos trabalham sobre a mesma informação.",
        items: [
          {
            role: "Garçom",
            icon: MonitorSmartphone,
            summary: "Atende e lança os pedidos de onde estiver, no celular, no tablet ou no terminal.",
            points: ["Abre mesas e comandas", "Lança pedidos com observações", "Transfere itens e comandas", "Solicita a pré-conta"],
          },
          {
            role: "Gerente",
            icon: ScanEye,
            summary: "Enxerga o salão inteiro e acompanha o que precisa de atenção.",
            points: ["Status e tempo de cada mesa", "Autorização de cancelamentos e descontos", "Histórico de cada comanda"],
          },
          {
            role: "Caixa",
            icon: Wallet,
            summary: "Recebe o consumo organizado e fecha a conta sem redigitar nada.",
            points: ["Consumo separado por comanda", "Divisão de conta e pagamentos fracionados", "Fechamento ligado ao caixa do turno"],
          },
        ],
      },
      flow: {
        title: "O que começa no salão segue pela operação",
        emphasis: "segue pela operação",
        text: "A comanda é o ponto de partida. O mesmo lançamento alimenta a produção, o caixa e a gestão, sem ninguém digitar nada duas vezes.",
        steps: [
          { slug: "salao-e-comandas", text: "O pedido é lançado na comanda da mesa." },
          { slug: "pedidos-e-producao", text: "Os itens seguem para cozinha, bar ou chapa, com as observações." },
          { slug: "caixa-e-pagamentos", text: "O consumo chega pronto para dividir e receber." },
          { slug: "gestao-e-relatorios", text: "Vendas, descontos e cancelamentos entram nos relatórios." },
        ],
        also: "Na mesma base, a operação também alimenta estoque, financeiro e fiscal.",
      },
    },
    faqs: [
      {
        q: "Posso ter mais de uma comanda na mesma mesa?",
        a: "Sim. Você pode abrir comandas individuais para cada pessoa ou grupo na mesma mesa, mantendo o consumo separado até o momento de fechar a conta.",
      },
      {
        q: "É possível transferir uma comanda ou apenas alguns itens?",
        a: "Sim. A equipe pode transferir a comanda inteira ou itens específicos entre mesas e comandas. Assim, mudanças de lugar, divisão de grupos e correções não exigem refazer o pedido.",
      },
      {
        q: "Como a equipe sabe quais mesas precisam de atenção?",
        a: "O mapa de mesas concentra os atendimentos abertos e o status de cada um. Garçons e gestores consultam o mesmo cenário para organizar a sequência de atendimento e o fechamento.",
      },
      {
        q: "O consumo do salão chega ao caixa e à gestão?",
        a: "Sim. Os lançamentos feitos na comanda seguem para o fechamento e compõem as informações usadas no caixa e nos relatórios, reduzindo conferências manuais entre áreas.",
      },
      {
        q: "O garçom pode lançar pedidos pelo celular ou tablet?",
        a: "Sim. A Velozt funciona em computadores, tablets e celulares, então o pedido pode ser lançado ali mesmo, na mesa. Os equipamentos ficam por conta do estabelecimento.",
      },
      {
        q: "Funciona para bar e balcão, onde o cliente não fica em uma mesa?",
        a: "Sim. Além do mapa de mesas, há o PDV de balcão e o cartão de consumo (cartão comanda), em que o consumo fica vinculado ao cartão entregue ao cliente até o pagamento.",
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
    screen: "pedidos",
    imageFile: "pedidos-e-producao.jpg",
    imageAlt: "Cozinha profissional em operação",
    detail: {
      overview: {
        title: "Um lançamento pensado para quem está no salão",
        emphasis: "quem está no salão",
        text: "O garçom encontra o produto em segundos, monta o item do jeito que o cliente pediu e envia. O sistema se encarrega de levar cada parte ao setor certo.",
        points: [
          {
            title: "Busca e categorias",
            text: "Encontre o produto pelo nome ou navegue pelas categorias, na mesma ordem em que o cardápio está organizado.",
          },
          {
            title: "Setor em cada produto",
            text: "Cada item já sabe para onde vai: cozinha, bar ou chapa. Ninguém precisa decidir isso na hora do pedido.",
          },
          {
            title: "Observações no item",
            text: "O ponto da carne ou o “sem cebola” fica no próprio item do pedido, e não em um recado à parte.",
          },
          {
            title: "Impressão por setor",
            text: "Antes de enviar, a tela mostra em quais setores o pedido vai sair. Um toque e cada setor recebe a sua parte.",
          },
        ],
      },
      journey: {
        title: "Um pedido, do salão à produção",
        emphasis: "do salão à produção",
        text: "Acompanhe o pedido do Rafael, na mesa 4: um hambúrguer com observação, uma batata e dois chopes.",
        steps: [
          {
            title: "O pedido sai completo do salão",
            text: "Rafael quer o hambúrguer da casa sem cebola e bem passado, com uma porção de batata rústica. O garçom escreve a observação no próprio item, escolhe a variação da batata e confere os adicionais. Nada fica para ser lembrado depois.",
            visual: "item-completo",
          },
          {
            title: "Cada setor recebe só a sua parte",
            text: "Um único envio, e o pedido se divide sozinho: hambúrguer e batata saem na impressora da chapa, os chopes saem no bar. Cada ticket traz a mesa, a comanda, o garçom e as observações, para o preparo começar sem perguntas.",
            visual: "tickets-por-setor",
          },
          {
            title: "Mudanças ficam registradas",
            text: "Rafael desiste de um dos chopes. O cancelamento pode exigir a autorização do gerente e fica registrado com quem pediu, quem autorizou e quando. A comanda se ajusta, e a conferência do turno não depende da memória de ninguém.",
            visual: "cancelamento",
          },
        ],
      },
      scenarios: {
        title: "Situações da cozinha e do bar",
        emphasis: "da cozinha e do bar",
        text: "Os detalhes que costumam se perder entre o salão e a produção, e como a Velozt cuida de cada um.",
        items: [
          {
            situation: "O cliente quer o prato sem um ingrediente.",
            answer: "A observação vai no próprio item e sai impressa no ticket do setor, logo abaixo do prato. Ninguém precisa voltar à mesa para confirmar.",
          },
          {
            situation: "A mesa pede prato, bebida e porção de uma vez.",
            answer: "Um único envio. Cada item sai no setor dele: o prato na cozinha, a bebida no bar e a porção na chapa.",
          },
          {
            situation: "O mesmo produto tem tamanhos ou versões diferentes.",
            answer: "Variações como meia porção, ou 300 e 500 ml, ficam cadastradas no produto e são escolhidas no lançamento, cada uma com o seu preço.",
          },
          {
            situation: "O cliente pede o combo da casa.",
            answer: "O combo fica cadastrado no cardápio com os itens que o compõem e o preço próprio, e entra no pedido como qualquer outro produto.",
          },
          {
            situation: "Um item foi lançado errado e já foi para a produção.",
            answer: "O cancelamento fica registrado, com autorização quando a casa exige, e aparece no relatório de cancelamentos do dia.",
          },
          {
            situation: "Entrou um prato novo no cardápio, ou um preço mudou.",
            answer: "Você ajusta o produto no cadastro, com categoria, preço e setor de produção, e o lançamento passa a usar a nova versão.",
          },
        ],
      },
      roles: {
        title: "Cada um com a informação de que precisa",
        emphasis: "de que precisa",
        text: "Quem atende, quem produz e quem organiza a operação trabalham sobre o mesmo pedido, cada um com a sua parte.",
        items: [
          {
            role: "Garçom",
            icon: MonitorSmartphone,
            summary: "Monta o pedido completo na mesa, pelo celular, pelo tablet ou no terminal.",
            points: ["Busca por nome ou categoria", "Variações e adicionais no lançamento", "Observações em cada item", "Envio em um toque"],
          },
          {
            role: "Cozinha, bar e chapa",
            icon: ChefHat,
            summary: "Recebe só o que precisa produzir, com todos os detalhes no ticket.",
            points: ["Ticket separado por setor", "Mesa, comanda e garçom identificados", "Observações abaixo de cada item"],
          },
          {
            role: "Gerente",
            icon: ScanEye,
            summary: "Organiza o cardápio e acompanha o que mudou ao longo do turno.",
            points: ["Produtos, combos e setores de produção", "Autorização de cancelamentos", "Registro de alterações e cancelamentos"],
          },
        ],
      },
      flow: {
        title: "Da comanda à conta, passando pela produção",
        emphasis: "passando pela produção",
        text: "O pedido chega da comanda e segue para a conta e para os relatórios. Ninguém lança o mesmo item duas vezes.",
        steps: [
          { slug: "salao-e-comandas", text: "O pedido nasce na comanda da mesa." },
          { slug: "pedidos-e-producao", text: "Os itens se dividem entre cozinha, bar e chapa." },
          { slug: "caixa-e-pagamentos", text: "O que foi pedido já está na conta da mesa." },
          { slug: "gestao-e-relatorios", text: "Produtos vendidos e cancelamentos entram nos relatórios." },
        ],
        also: "Com o estoque completo, a ficha técnica liga cada prato aos insumos que ele usa.",
      },
    },
    faqs: [
      {
        q: "Como observações e adicionais chegam à produção?",
        a: "Eles seguem vinculados ao item do pedido. A cozinha recebe o contexto necessário para preparar o pedido conforme combinado, sem depender de recados paralelos.",
      },
      {
        q: "O pedido pode ser separado por setor?",
        a: "Sim. A operação pode direcionar os itens para setores como cozinha, bar e chapa, para que cada time visualize o que precisa produzir.",
      },
      {
        q: "O que acontece quando um pedido é alterado ou cancelado?",
        a: "As alterações e os cancelamentos ficam registrados para a conferência do turno. Isso dá mais clareza à equipe e à gestão sobre o que mudou na operação.",
      },
      {
        q: "A produção conversa com o atendimento e o caixa?",
        a: "Sim. O pedido nasce no atendimento, é enviado à produção e permanece ligado ao consumo que será conferido no caixa e nos relatórios.",
      },
      {
        q: "Posso cadastrar variações, adicionais e combos?",
        a: "Sim. O cardápio aceita categorias, preços e variações, adicionais e modificadores, além de combos. Cada produto fica ligado ao seu setor de produção.",
      },
      {
        q: "Preciso de uma impressora em cada setor?",
        a: "A impressão é feita por setor, então cada área que recebe pedidos (cozinha, bar ou chapa) costuma ter a sua impressora. Os equipamentos ficam por conta do estabelecimento.",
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
    screen: "pagamentos",
    imageFile: "caixa-e-pagamentos.jpg",
    imageAlt: "Atendimento de caixa em restaurante",
    detail: {
      overview: {
        title: "Fechar a conta sem fazer conta",
        emphasis: "sem fazer conta",
        text: "Pré-conta, divisão, troco e desconto ficam lado a lado. Quem está no caixa vê tudo o que precisa para fechar a mesa com segurança.",
        points: [
          {
            title: "Pré-conta da mesa",
            text: "Todo o consumo da mesa, item por item, com o total e há quanto tempo ela está aberta.",
          },
          {
            title: "Divisão em partes",
            text: "A conta se divide entre as pessoas da mesa, e cada parte tem a sua própria forma de pagamento.",
          },
          {
            title: "Troco calculado",
            text: "Informe quanto o cliente entregou e o troco aparece na hora, sem conta de cabeça.",
          },
          {
            title: "Desconto com autorização",
            text: "Descontos podem exigir a autorização de um gerente antes de concluir o pagamento.",
          },
        ],
      },
      journey: {
        title: "Uma conta, da pré-conta ao fechamento do turno",
        emphasis: "ao fechamento do turno",
        text: "Acompanhe a mesa 9: três amigos, uma conta de R$ 206,00 e três formas de pagamento diferentes.",
        steps: [
          {
            title: "A divisão que a mesa pedir",
            text: "A pré-conta mostra o consumo completo para o grupo conferir. Como cada um vai pagar a sua parte, o caixa divide a conta em três partes iguais. Se cada pessoa tivesse a sua comanda, a divisão já viria pronta.",
            visual: "divisao",
          },
          {
            title: "Cada parte com a sua forma de pagamento",
            text: "O primeiro paga no crédito, o segundo em dinheiro e o terceiro no débito. Para o dinheiro, o caixa informa o valor recebido e o troco aparece na hora. A tela mostra o que já foi pago e o que falta para fechar a mesa.",
            visual: "pagamento-fracionado",
          },
          {
            title: "Tudo cai no caixa do turno",
            text: "Cada recebimento entra no caixa do turno, junto com o fundo de troco, as sangrias e os suprimentos. No fechamento, o sistema mostra quanto deveria haver em dinheiro, e conferir o caixa é só comparar com o valor contado.",
            visual: "fechamento-turno",
          },
        ],
      },
      scenarios: {
        title: "Situações do fechamento",
        emphasis: "do fechamento",
        text: "O fim do atendimento é onde aparecem as exceções. Veja como a Velozt lida com as mais comuns.",
        items: [
          {
            situation: "Cada pessoa da mesa quer pagar de um jeito.",
            answer: "Divida a conta em partes e registre um pagamento para cada uma: crédito, débito ou dinheiro. A tela mostra quanto já foi recebido e quanto falta.",
          },
          {
            situation: "O cliente paga uma conta de R$ 68 com uma nota de R$ 100.",
            answer: "O caixa informa o valor recebido e o troco é calculado na hora, sem conta de cabeça e sem erro na pressa.",
          },
          {
            situation: "O gerente quer dar um desconto para um cliente da casa.",
            answer: "O desconto pode exigir a autorização do gerente e entra no relatório de descontos, com quem aplicou e quem autorizou.",
          },
          {
            situation: "O caixa acumulou dinheiro demais no meio do turno.",
            answer: "Registre uma sangria para o cofre. A retirada fica no histórico de movimentações, e o saldo esperado do caixa se ajusta.",
          },
          {
            situation: "O troco acabou no começo do movimento.",
            answer: "Registre um suprimento para reforçar o troco, com o valor, o horário e o responsável.",
          },
          {
            situation: "Um cliente fiel acerta a conta só no fim do mês.",
            answer: "Com as contas assinadas, o consumo fica registrado no nome do cliente para ser pago depois, sem caderninho.",
          },
        ],
      },
      roles: {
        title: "Do caixa ao financeiro, a mesma informação",
        emphasis: "a mesma informação",
        text: "Quem recebe, quem confere e quem cuida do dinheiro da casa olham para os mesmos registros.",
        items: [
          {
            role: "Caixa",
            icon: Wallet,
            summary: "Recebe de cada cliente do jeito que ele quiser pagar e fecha o turno sem planilha.",
            points: ["Divisão de conta e pagamentos fracionados", "Cálculo de troco", "Sangrias e suprimentos", "Fechamento do turno com conferência"],
          },
          {
            role: "Gerente",
            icon: ScanEye,
            summary: "Autoriza o que foge da rotina e confere o turno com o histórico à mão.",
            points: ["Autorização de descontos", "Conferência de valores no fechamento", "Histórico de movimentações do caixa"],
          },
          {
            role: "Financeiro",
            icon: BarChart3,
            summary: "Vê os recebimentos organizados por forma de pagamento, sem consolidar nada à mão.",
            points: ["Recebimentos por forma de pagamento", "Relatório de descontos", "Contas a pagar, a receber e fluxo de caixa"],
          },
        ],
      },
      flow: {
        title: "O fim do atendimento é o começo da gestão",
        emphasis: "o começo da gestão",
        text: "O caixa recebe o que veio do salão e da produção, e entrega para a gestão os números do dia, já organizados.",
        steps: [
          { slug: "salao-e-comandas", text: "Comandas separadas por pessoa chegam prontas para dividir." },
          { slug: "pedidos-e-producao", text: "Tudo o que foi pedido já está na conta da mesa." },
          { slug: "caixa-e-pagamentos", text: "Cada pagamento é registrado com a sua forma de recebimento." },
          { slug: "gestao-e-relatorios", text: "Recebimentos, descontos e movimentações de caixa entram nos relatórios." },
        ],
        also: "Os recebimentos também alimentam o financeiro, e a emissão fiscal pode ser contratada à parte.",
      },
    },
    faqs: [
      {
        q: "Como funciona a divisão de conta?",
        a: "A equipe pode dividir o consumo e registrar pagamentos fracionados, acompanhando situações comuns como grupos que pagam separadamente ou usam mais de uma forma de pagamento.",
      },
      {
        q: "Quais formas de pagamento posso registrar?",
        a: "A plataforma registra as formas de recebimento utilizadas e calcula o troco quando necessário, deixando a conferência do fechamento mais objetiva.",
      },
      {
        q: "Consigo controlar abertura, sangrias e suprimentos?",
        a: "Sim. A rotina contempla fundo de troco, abertura, sangrias, suprimentos e fechamento, com histórico das movimentações para a conferência do turno.",
      },
      {
        q: "O que acontece com os recebimentos depois do fechamento?",
        a: "Os pagamentos registrados alimentam o caixa e os relatórios de gestão, dando visibilidade sobre vendas e formas de recebimento sem consolidar dados à mão.",
      },
      {
        q: "A Velozt se integra à maquininha de cartão?",
        a: "Sim, pela integração TEF, contratada à parte. Com ela, o pagamento no cartão sai integrado ao PDV, sem digitar o valor de novo na maquininha.",
      },
      {
        q: "Consigo emitir nota fiscal?",
        a: "Sim. A Velozt emite NFC-e e NF-e e também atende o MEI. O emissor fiscal é contratado à parte, com valor conforme o volume de notas do mês.",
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
    screen: "relatorios",
    imageFile: "gestao-e-relatorios.jpg",
    imageAlt: "Gestor analisando indicadores de restaurante",
    detail: {
      overview: {
        title: "O desempenho da casa, sem montar planilha",
        emphasis: "sem montar planilha",
        text: "Os relatórios reúnem o que a operação registrou ao longo do dia. Você escolhe o período e lê o resultado, em vez de juntar números de vários lugares.",
        points: [
          {
            title: "Vendas por período",
            text: "Hoje, os últimos sete dias ou o mês, para comparar o movimento e enxergar a tendência.",
          },
          {
            title: "Formas de pagamento",
            text: "Quanto entrou em crédito, débito e dinheiro, e a participação de cada um no total.",
          },
          {
            title: "Produtos e operadores",
            text: "O que mais vende, em quantidade e em valor, e quanto cada operador vendeu.",
          },
          {
            title: "Cancelamentos e descontos",
            text: "As exceções do dia, com o valor de cada uma e a indicação de que houve autorização.",
          },
        ],
      },
      journey: {
        title: "Um dia de operação, visto pela gestão",
        emphasis: "visto pela gestão",
        text: "Tudo o que o salão, a produção e o caixa registraram no dia, agora do ponto de vista de quem cuida do negócio.",
        steps: [
          {
            title: "O dia inteiro em um painel",
            text: "No meio da tarde, o painel já responde o essencial: quanto a casa vendeu, quantas comandas fechou, qual foi o ticket médio e quanto ainda está em aberto no salão. As barras da semana mostram se o movimento de hoje está dentro do esperado.",
            visual: "painel-do-dia",
          },
          {
            title: "O que vendeu e quem vendeu",
            text: "As vendas por produto mostram o que puxa o faturamento, em quantidade e em valor. Logo abaixo, as vendas por operador ajudam a entender o turno de cada pessoa da equipe, sem depender de anotação paralela.",
            visual: "produtos-e-operadores",
          },
          {
            title: "Exceções com nome e horário",
            text: "Dois cancelamentos e um desconto no dia. Cada um aparece com horário, valor, quem fez e quem autorizou. A conferência do turno deixa de depender de perguntar a cada pessoa o que aconteceu.",
            visual: "excecoes",
          },
        ],
      },
      scenarios: {
        title: "Perguntas que todo dono faz",
        emphasis: "todo dono faz",
        text: "As dúvidas do dia a dia da gestão, e onde a Velozt ajuda a respondê-las.",
        items: [
          {
            situation: "Quanto vendemos hoje, e como isso se compara à semana?",
            answer: "O painel mostra as vendas do dia ao lado dos últimos sete dias. O relatório de vendas por período estende a comparação ao mês.",
          },
          {
            situation: "Qual prato vende mais, e qual quase não sai?",
            answer: "As vendas por produto, em quantidade e em valor, ajudam a decidir o que destacar, o que rever e o que tirar do cardápio.",
          },
          {
            situation: "Quanto entrou em cartão e quanto em dinheiro?",
            answer: "O relatório de formas de pagamento separa cada tipo de recebimento, com os mesmos valores que o caixa registrou no turno.",
          },
          {
            situation: "Por que o caixa fechou com diferença?",
            answer: "O histórico de movimentações mostra abertura, sangrias e suprimentos com horário e responsável, para encontrar a origem da diferença.",
          },
          {
            situation: "Quanto custa, de verdade, cada prato que eu vendo?",
            answer: "Com o estoque completo, a ficha técnica liga cada prato aos insumos que ele usa, e o CMV mostra o custo do que foi vendido.",
          },
          {
            situation: "Quais contas vencem esta semana?",
            answer: "No financeiro, contas a pagar e a receber e o fluxo de caixa ficam na mesma plataforma que registra as vendas.",
          },
        ],
      },
      roles: {
        title: "Do turno ao mês, cada um com o seu recorte",
        emphasis: "cada um com o seu recorte",
        text: "A mesma base serve para conferir o turno, acompanhar o negócio e organizar o dinheiro da casa.",
        items: [
          {
            role: "Gerente",
            icon: ScanEye,
            summary: "Confere o turno antes de encerrar o dia, com as exceções à vista.",
            points: ["Cancelamentos e descontos do dia", "Movimentações de caixa", "Vendas por operador"],
          },
          {
            role: "Dono",
            icon: TrendingUp,
            summary: "Acompanha a evolução das vendas e decide com base no que a operação registrou.",
            points: ["Vendas por período", "Vendas por produto", "Ticket médio e formas de pagamento"],
          },
          {
            role: "Financeiro",
            icon: Wallet,
            summary: "Organiza o dinheiro da casa a partir dos recebimentos já registrados.",
            points: ["Recebimentos por forma de pagamento", "Contas a pagar e a receber", "Fluxo de caixa"],
          },
        ],
      },
      flow: {
        title: "Os números já chegam prontos",
        emphasis: "chegam prontos",
        text: "Ninguém precisa consolidar dados no fim do dia. Cada área registra o que faz enquanto trabalha, e os relatórios só reúnem.",
        steps: [
          { slug: "salao-e-comandas", text: "Cada comanda fechada vira uma venda registrada." },
          { slug: "pedidos-e-producao", text: "Produtos vendidos, alterações e cancelamentos." },
          { slug: "caixa-e-pagamentos", text: "Recebimentos, descontos e movimentações de caixa." },
          { slug: "gestao-e-relatorios", text: "Tudo reunido em relatórios, sem planilha paralela." },
        ],
        also: "Na mesma base, estoque, financeiro e fiscal completam a visão do negócio.",
      },
    },
    faqs: [
      {
        q: "Quais informações posso acompanhar nos relatórios?",
        a: "Você pode analisar vendas por período, produto e operador, formas de pagamento, descontos, cancelamentos e movimentações de caixa para entender o desempenho da operação.",
      },
      {
        q: "Consigo comparar a atuação de operadores e turnos?",
        a: "Sim. As vendas por operador ajudam a contextualizar cada turno e tornam a conferência mais objetiva, sem transformar a rotina em uma planilha paralela.",
      },
      {
        q: "Os dados de caixa entram nos relatórios?",
        a: "Sim. Recebimentos e movimentações de caixa ficam organizados na mesma base usada pela gestão, facilitando a leitura e a conferência ao final do dia.",
      },
      {
        q: "A gestão também considera estoque, financeiro e fiscal?",
        a: "A Velozt foi pensada como uma plataforma conectada: a rotina operacional gera dados que apoiam a gestão, o controle de estoque, o financeiro e as obrigações fiscais.",
      },
      {
        q: "Consigo ver as vendas de um período específico?",
        a: "Sim. As vendas podem ser analisadas por período, do dia ao mês, para comparar o movimento e acompanhar a evolução da casa.",
      },
      {
        q: "Os relatórios mostram o custo dos pratos?",
        a: "Com o estoque completo, sim: a ficha técnica e o CMV mostram o custo de cada prato a partir dos insumos usados. O estoque completo vem incluso nos planos Prato principal e Menu premium, e pode ser contratado à parte no Entrada.",
      },
    ],
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}
