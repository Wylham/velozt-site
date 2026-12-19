export const site = {
  name: "Velozt",
  operator: {
    name: "68.688.002 Enairon Willams Lima da Silva",
    cnpj: "68.688.002/0001-59",
    address: "Rua JH 4, nº 0, Quadra 15, Lote 29, Residencial Jardim Helena, Rio Verde, GO, CEP 75912-282",
  },
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3001",
  tagline: "Sua operação na velocidade certa.",
  title: "Velozt: PDV e gestão para food services",
  description:
    "Centralize atendimento, pedidos, produção, estoque, clientes e financeiro em uma plataforma de PDV e gestão desenvolvida para o Food Service.",
  contact: {
    email: "veloztapp@gmail.com",
    whatsapp: {
      display: "(64) 99288-0832",
      href: `https://wa.me/5564992880832?text=${encodeURIComponent(
        "Olá! Vim pelo site da Velozt e quero conhecer a plataforma para o meu Food Service. Pode me ajudar?",
      )}`,
    },
  },
  // Formulário de contato (Web3Forms). A access key é pública por design: o envio sai do navegador
  // e o Web3Forms entrega no e-mail cadastrado na conta dele.
  forms: {
    web3formsAccessKey: "3fed8bec-0cc7-415b-9ebc-5afdf9e4ea1d",
    // Liga/desliga do hCaptcha. Vazio = desligado. Para ligar, use a sitekey compartilhada do Web3Forms
    // (plano gratuito): "50b2fe65-b00b-4b9e-ad62-3ba471098be2".
    // Mude junto com o painel do Web3Forms (Security Settings > Captcha Protection): se um lado exigir
    // o captcha e o outro não, os envios falham.
    hcaptchaSitekey: "",
  },
  // Redes sem link ficam ocultas: basta preencher o href quando o perfil existir.
  social: [
    { label: "Instagram", handle: "@velozt.app", href: "https://www.instagram.com/velozt.app/" },
    { label: "LinkedIn", handle: "", href: "" },
    { label: "YouTube", handle: "", href: "" },
  ].filter((s) => s.href),
  // Navegação principal (header). "Soluções" abre o mega menu definido em `solutionsMenu`.
  nav: [
    { label: "Soluções", href: "/solucoes/salao-e-comandas" },
    { label: "Preço", href: "/planos" },
    { label: "Contato", href: "/contato" },
    { label: "Blog", href: "/blog" },
  ],
  // Colunas de links do rodapé. Segmentos ainda não têm página própria: apontam para a seção da home.
  footerColumns: [
    {
      title: "Soluções",
      links: [
        { label: "Salão e comandas", href: "/solucoes/salao-e-comandas" },
        { label: "Pedidos e produção", href: "/solucoes/pedidos-e-producao" },
        { label: "Caixa e pagamentos", href: "/solucoes/caixa-e-pagamentos" },
        { label: "Gestão e relatórios", href: "/solucoes/gestao-e-relatorios" },
        { label: "Conheça a plataforma", href: "/plataforma" },
      ],
    },
    {
      title: "Segmentos",
      links: [
        { label: "Restaurantes e self-service", href: "/#segmentos" },
        { label: "Bares e pubs", href: "/#segmentos" },
        { label: "Hamburguerias e lanchonetes", href: "/#segmentos" },
        { label: "Padarias e cafeterias", href: "/#segmentos" },
        { label: "Pizzarias", href: "/#segmentos" },
        { label: "Churrascarias", href: "/#segmentos" },
      ],
    },
    {
      title: "A Velozt",
      links: [
        { label: "Por que a Velozt?", href: "/diferenciais" },
        { label: "Planos e preços", href: "/planos" },
        { label: "Blog", href: "/blog" },
        { label: "Contato", href: "/contato" },
      ],
    },
  ],
  solutionsMenu: {
    columns: [
      {
        title: "No atendimento",
        items: [
          {
            label: "Salão e comandas",
            href: "/solucoes/salao-e-comandas",
            description: "Mesas e comandas sem perder o histórico.",
          },
          {
            label: "Pedidos e produção",
            href: "/solucoes/pedidos-e-producao",
            description: "Pedidos claros para cozinha, bar e chapa.",
          },
        ],
      },
      {
        title: "No fechamento e na gestão",
        items: [
          {
            label: "Caixa e pagamentos",
            href: "/solucoes/caixa-e-pagamentos",
            description: "Divida contas e feche o caixa com controle.",
          },
          {
            label: "Gestão e relatórios",
            href: "/solucoes/gestao-e-relatorios",
            description: "Vendas e movimentações para decidir melhor.",
          },
        ],
      },
      {
        title: "Conheça a Velozt",
        items: [
          {
            label: "Plataforma",
            href: "/plataforma",
            description: "Toda a operação conectada em um só lugar.",
          },
          {
            label: "Diferenciais",
            href: "/diferenciais",
            description: "O que nos torna diferentes no Food Service.",
          },
        ],
      },
    ],
    footer: {
      label: "Fale com o nosso time",
      description: "Mostramos a Velozt funcionando na rotina da sua operação.",
      href: "/contato",
    },
  },
} as const;
