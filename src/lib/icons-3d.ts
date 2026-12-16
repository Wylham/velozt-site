/**
 * Registro único dos ícones 3D (renders WebP com fundo transparente, em public/icons-3d).
 * Cada arquivo é recortado rente à arte, sem sobra transparente: o tamanho na tela vem do Icon3D.
 * Os componentes usam a chave, nunca o caminho do arquivo.
 * O `alt` só é usado quando o ícone aparece sozinho; ao lado de um título ele é decorativo.
 */
export const icons3d = {
  mesa: { src: "/icons-3d/mesa.webp", alt: "Mesa com guarda-sol e quatro cadeiras, em azul e branco" },
  // Sempre a versão sem selo: o selo de % sugeria desconto, que não faz parte do escopo.
  comanda: { src: "/icons-3d/comanda.webp", alt: "Comanda com código de barras" },
  pedido: { src: "/icons-3d/pedido.webp", alt: "Sineta de pedido com sinal de confirmado" },
  pagamento: { src: "/icons-3d/pagamento.webp", alt: "Maquininha de cartão com cartão azul e moeda" },
  caixa: { src: "/icons-3d/caixa.webp", alt: "Caixa registradora com gaveta de moedas" },
  nfce: { src: "/icons-3d/nfce.webp", alt: "Nota fiscal com sinal de confirmada" },
  estoque: { src: "/icons-3d/estoque.webp", alt: "Caixa lacrada com etiqueta de código de barras" },
  financeiro: { src: "/icons-3d/financeiro.webp", alt: "Relatório financeiro com gráfico de barras e seta de crescimento" },
  dashboard: { src: "/icons-3d/dashboard.webp", alt: "Painel de gestão com gráficos e indicadores" },
  delivery: { src: "/icons-3d/delivery.webp", alt: "Moto de entrega levando uma caixa" },
  raio: { src: "/icons-3d/raio.webp", alt: "Raio azul, símbolo de velocidade" },
} as const;

export type Icon3DName = keyof typeof icons3d;
