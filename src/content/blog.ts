import { BarChart3, ChefHat, CreditCard, LayoutGrid, Wallet, type LucideIcon } from "lucide-react";

export type BlogCategory = "Operação" | "Gestão" | "Guias";

export type BlogSection = { heading?: string; paragraphs: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  /** AAAA-MM-DD */
  date: string;
  author: string;
  readingTime: string;
  /** Ícone usado na capa enquanto não houver imagem. */
  icon: LucideIcon;
  /** Opcional: arquivo em /public/images/blog/. Sem ele, a capa usa o gradiente da marca. */
  coverFile?: string;
  coverAlt?: string;
  sections: BlogSection[];
};

export type PostSummary = Pick<BlogPost, "slug" | "title" | "excerpt" | "category" | "date" | "author">;

/**
 * Artigos de EXEMPLO: substitua pelos textos reais.
 * O primeiro (mais recente) vira o destaque; os dois seguintes formam a coluna empilhada;
 * os demais aparecem na grade "Mais artigos".
 */
const posts: BlogPost[] = [
  {
    slug: "como-organizar-o-salao-nos-horarios-de-pico",
    title: "Como organizar o salão nos horários de pico",
    excerpt:
      "Mesas, contas e transferências em um só lugar ajudam a equipe a manter o ritmo quando o movimento aumenta.",
    category: "Operação",
    date: "2026-11-18",
    author: "Equipe Velozt",
    readingTime: "4 min de leitura",
    icon: LayoutGrid,
    sections: [
      {
        paragraphs: [
          "Nos horários de maior movimento, o que mais atrapalha o atendimento raramente é a falta de gente. Em geral, é a falta de informação: quais mesas estão abertas, o que já foi pedido e quem está esperando a conta.",
        ],
      },
      {
        heading: "Deixe o status das mesas visível para todos",
        paragraphs: [
          "Quando garçons e gestores olham para o mesmo salão, a equipe decide mais rápido quem atende quem. Mesas ocupadas e em pré-conta ficam claras logo de início, com o responsável e o tempo de cada uma, sem precisar perguntar no salão.",
        ],
      },
      {
        heading: "Deixe a divisão para a hora de pagar",
        paragraphs: [
          "Com uma conta por mesa, o garçom lança tudo no mesmo lugar e não perde tempo separando o consumo durante o pico. Na hora de pagar, a conta se divide em partes iguais ou no valor de cada um. Se alguém mudar de mesa, a transferência leva o item ou a mesa inteira, sem refazer o pedido.",
        ],
      },
    ],
  },
  {
    slug: "divisao-de-conta-sem-confusao",
    title: "Divisão de conta sem confusão: como fechar mesas com vários pagamentos",
    excerpt:
      "Pré-conta, partes iguais ou valores livres e troco calculado: o passo a passo para fechar a conta sem fila no caixa.",
    category: "Operação",
    date: "2026-11-12",
    author: "Equipe Velozt",
    readingTime: "5 min de leitura",
    icon: CreditCard,
    sections: [
      {
        paragraphs: [
          "Grupos que pagam separadamente, usam mais de uma forma de pagamento ou pedem a conta dividida em partes iguais fazem parte da rotina do salão. O fechamento fica mais simples quando a equipe tem um roteiro claro.",
        ],
      },
      {
        heading: "Comece pela pré-conta",
        paragraphs: [
          "Apresentar a pré-conta antes do pagamento permite que o cliente confira o consumo e que a equipe corrija qualquer item antes de registrar os recebimentos.",
        ],
      },
      {
        heading: "Registre cada pagamento separadamente",
        paragraphs: [
          "Divida a conta em partes iguais ou receba valores livres até quitar. Cada parte é recebida na forma escolhida: PIX, crédito, débito ou dinheiro. Em pagamentos em dinheiro, o troco é calculado na própria tela, o que evita erro de conta no balcão.",
        ],
      },
    ],
  },
  {
    slug: "o-que-conferir-no-fechamento-de-caixa",
    title: "O que conferir no fechamento de caixa ao final do turno",
    excerpt:
      "Fundo de troco, sangrias, suprimentos e recebimentos: uma lista simples para começar o dia seguinte sem dúvidas.",
    category: "Gestão",
    date: "2026-11-05",
    author: "Equipe Velozt",
    readingTime: "4 min de leitura",
    icon: Wallet,
    sections: [
      {
        paragraphs: [
          "Um fechamento de caixa organizado começa na abertura do turno. Saber quanto havia de fundo de troco e quais movimentações aconteceram ao longo do dia torna a conferência final bem mais objetiva.",
        ],
      },
      {
        heading: "Conte o dinheiro antes de ver o esperado",
        paragraphs: [
          "Na contagem cega, o operador informa o dinheiro contado sem saber quanto o sistema espera. Só depois aparecem o saldo esperado (fundo de troco, vendas em dinheiro, suprimentos e sangrias) e a diferença. Assim a contagem é honesta, e o histórico de movimentações ajuda a encontrar a origem de qualquer diferença.",
        ],
      },
      {
        heading: "Registre toda movimentação no momento em que ela acontece",
        paragraphs: [
          "Sangrias e suprimentos anotados depois costumam ser a principal fonte de divergência. Registrar na hora deixa o histórico completo e o fechamento sem surpresas.",
        ],
      },
    ],
  },
  {
    slug: "pedidos-por-setor-menos-ruido-entre-salao-e-cozinha",
    title: "Pedidos por setor: menos ruído entre salão e cozinha",
    excerpt:
      "Observações, adicionais e envio por setor ajudam cozinha, bar e chapa a produzir exatamente o que foi pedido.",
    category: "Guias",
    date: "2026-10-29",
    author: "Equipe Velozt",
    readingTime: "3 min de leitura",
    icon: ChefHat,
    sections: [
      {
        paragraphs: [
          "Recado repetido, papel perdido e preparo errado costumam ter a mesma origem: o pedido saiu do salão incompleto. Organizar a informação antes de enviar à produção evita boa parte desses problemas.",
        ],
      },
      {
        heading: "Mantenha as observações junto do item",
        paragraphs: [
          "Quando a observação (como o ponto da carne ou a retirada de um ingrediente) fica ligada ao item, o setor recebe o contexto completo e não depende de recados paralelos.",
        ],
      },
      {
        heading: "Envie cada item para o setor certo",
        paragraphs: [
          "Direcionar os itens para cozinha, bar e chapa permite que cada equipe veja apenas o que precisa produzir, e que alterações e cancelamentos fiquem registrados para a conferência do turno.",
        ],
      },
    ],
  },
  {
    slug: "relatorios-para-acompanhar-no-dia-a-dia",
    title: "Quais relatórios acompanhar no dia a dia do Food Service",
    excerpt:
      "Vendas por período, por produto e por operador, além de descontos e cancelamentos: por onde começar a olhar os números.",
    category: "Gestão",
    date: "2026-10-22",
    author: "Equipe Velozt",
    readingTime: "5 min de leitura",
    icon: BarChart3,
    sections: [
      {
        paragraphs: [
          "Ter muitos relatórios não ajuda se ninguém sabe qual olhar primeiro. Para começar, vale escolher poucos indicadores e acompanhá-los com regularidade.",
        ],
      },
      {
        heading: "Vendas por período e por produto",
        paragraphs: [
          "Comparar dias e turnos mostra os horários de maior movimento. Já as vendas por produto indicam o que sustenta o cardápio e o que pode ser revisto.",
        ],
      },
      {
        heading: "Descontos e cancelamentos com autorização",
        paragraphs: [
          "Acompanhar descontos e cancelamentos, junto de quem autorizou cada um, dá à gestão clareza sobre o que mudou na operação e facilita a conversa com a equipe.",
        ],
      },
    ],
  },
];

export const blogPosts: BlogPost[] = [...posts].sort((a, b) => b.date.localeCompare(a.date));

/** Categorias que realmente têm artigos, na ordem em que aparecem. */
export const blogCategories: BlogCategory[] = [...new Set(blogPosts.map((p) => p.category))];

export function getPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

/** Até `limit` artigos para "Você pode se interessar por": mesma categoria primeiro, depois os mais recentes. */
export function getRelatedPosts(slug: string, limit = 3) {
  const current = getPost(slug);
  const others = blogPosts.filter((post) => post.slug !== slug);
  const sameCategory = others.filter((post) => post.category === current?.category);
  const rest = others.filter((post) => post.category !== current?.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
