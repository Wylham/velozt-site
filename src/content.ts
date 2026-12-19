import { BarChart3, ChefHat, CreditCard, FileText, LayoutGrid, UtensilsCrossed, Wallet, type LucideIcon } from "lucide-react";
import type { ScreenKey } from "@/components/vitrine/sizes";
import { plan } from "@/content/pricing";
import { brlShort } from "@/lib/format";

type Feature = {
  id: string;
  label: string;
  icon: LucideIcon;
  headline: string;
  highlights: string[];
} & ({ screen: ScreenKey; preview?: never } | { preview: "cardapio"; screen?: never });

export const features: Feature[] = [
  {
    id: "mesas", label: "Mesas", icon: LayoutGrid, screen: "mesas",
    headline: "Organize o salão e acompanhe cada mesa, da abertura à conta",
    highlights: ["Abertura da mesa pelo número", "Uma conta por mesa, com responsável e pessoas", "Transferência de mesa e de itens", "Acompanhamento do status das mesas", "Pré-conta para conferência"],
  },
  {
    id: "cardapio", label: "Cardápio e produtos", icon: UtensilsCrossed, preview: "cardapio",
    headline: "Apresente seus produtos em um cardápio online",
    highlights: ["Produtos organizados por categoria", "Fotos e descrições dos pratos", "Preços e opções de porção", "Visualização no celular"],
  },
  {
    id: "pedidos", label: "Pedidos e produção", icon: ChefHat, screen: "pedidos",
    headline: "Conecte o atendimento à produção e mantenha os pedidos organizados durante toda a operação",
    highlights: ["Lançamento de pedidos", "Observações e modificadores", "Envio de pedidos por setor", "Impressão para cozinha, bar e chapa", "Registro de alterações e cancelamentos"],
  },
  {
    id: "pagamentos", label: "Pagamentos e fechamento", icon: CreditCard, screen: "pagamentos",
    headline: "Tenha mais flexibilidade e controle no fechamento das contas",
    highlights: ["Divisão em partes iguais ou valores livres", "PIX, cartão, dinheiro e cortesia", "Cálculo de troco", "Desconto na conta, com limite por cargo", "Cortesia com autorização", "Pré-conta para conferência"],
  },
  {
    id: "caixa", label: "Controle de caixa", icon: Wallet, screen: "caixa",
    headline: "Organize a movimentação financeira da operação com mais transparência",
    highlights: ["Abertura de caixa", "Fundo de troco", "Sangrias e suprimentos", "Fechamento de turno", "Conferência cega de valores", "Histórico de movimentações"],
  },
  {
    id: "fiscal", label: "Emissão fiscal", icon: FileText, screen: "fiscal",
    headline: "Acompanhe os cupons e o fluxo fiscal pelo PDV",
    highlights: ["Opção NFC-e ao finalizar a venda", "Consulta de cupons em Vendas", "Autorização e cancelamento de NFC-e planejados", "Cadastro fiscal de produtos"],
  },
  {
    id: "relatorios", label: "Relatórios e acompanhamento", icon: BarChart3, screen: "relatorio-pdv",
    headline: "Acompanhe as vendas e confira o caixa direto no PDV",
    highlights: ["Vendas dos últimos 7 dias operacionais", "Vendas por forma de pagamento", "Vendas por operador", "Conferência do dinheiro em caixa", "Sangrias e suprimentos"],
  },
];

/*
 * FAQ da home: dúvidas comerciais, em respostas curtas e com poucos números.
 * As dúvidas técnicas de cada módulo ficam no FAQ da própria página de solução.
 */
export const faqs = [
  {
    q: "O que é a Velozt?",
    a: "Uma plataforma de PDV e gestão para Food Service, de restaurantes e bares a pizzarias, lanchonetes e padarias. Atendimento, produção, caixa, delivery, estoque, financeiro e fiscal em um só sistema.",
  },
  {
    q: "Quais são os planos da Velozt?",
    a: `Entrada (${brlShort(plan("entrada").price!.monthly)}/mês): PDV completo e retaguarda. Prato principal (${brlShort(plan("prato").price!.monthly)}/mês): soma delivery próprio, iFood e estoque. Menu premium (sob consulta): montado sob medida para operações maiores.`,
  },
  {
    q: "Os equipamentos estão inclusos?",
    a: "Não. A Velozt fornece a tecnologia; computadores, celulares, tablets, impressoras e demais equipamentos ficam por conta do estabelecimento.",
  },
  {
    q: "Posso contratar só os módulos de que preciso?",
    a: "Sim. No plano Entrada, você adiciona apenas o que a operação pede: Delivery Online próprio, integração iFood, estoque completo, integração TEF para o cartão sair integrado ao PDV e acessos adicionais de PDV e terminal. Se você precisa de delivery, iFood e estoque juntos, o Prato principal já inclui os três por um valor menor do que contratá-los à parte.",
  },
  {
    q: "Vale mais a pena o plano mensal ou o anual?",
    a: "No anual, a mensalidade do plano sai mais barata e o valor é parcelado. Os módulos adicionais seguem com cobrança mensal.",
  },
  {
    q: "A Velozt faz emissão fiscal?",
    a: "O PDV tem o fluxo de NFC-e e a opção MEI para gerar cupom sem valor fiscal. A autorização da NFC-e e a emissão de NF-e estão planejadas. O emissor fiscal é contratado à parte, com valor conforme o volume de notas do mês.",
  },
  {
    q: "Já uso outro sistema. Como fica a troca?",
    a: "Cuidamos da migração dos seus dados e do treinamento da equipe. A Velozt fica pronta para uso em até 7 dias úteis.",
  },
  {
    q: "Como funciona o suporte?",
    a: "Suporte técnico local, com equipe própria, para dúvidas de uso, configurações e problemas no sistema. Atendemos em horário comercial, de segunda a sexta, com plantão até as 22h em qualquer dia, inclusive fins de semana e feriados.",
  },
  {
    q: "Tenho mais de uma unidade. Como funciona?",
    a: "Os planos são por estabelecimento. Para redes, o Menu premium é montado sob medida, com uma proposta única para todas as unidades.",
  },
  {
    q: "Como recebo uma proposta?",
    a: "Clique em Solicitar demonstração e fale com a nossa equipe pelo WhatsApp. Conhecemos a sua operação e enviamos a proposta.",
  },
];
