import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

export default function nextConfig(phase) {
  // Mantém os arquivos temporários do dev separados do build de produção.
  return {
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
    images: { qualities: [75, 92] },
    // A página "Salão e comandas" virou "Salão e mesas": o endereço antigo continua valendo.
    async redirects() {
      return [{ source: "/solucoes/salao-e-comandas", destination: "/solucoes/salao-e-mesas", permanent: true }];
    },
  };
}
