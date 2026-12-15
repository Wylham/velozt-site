# Velozt — site institucional e comercial

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Lucide Icons

## Como rodar

```bash
npm install
cp .env.example .env.local   # opcional: contato, redes, URL do site, webhook
npm run dev                  # http://localhost:3000
npm run build && npm start   # produção
npm run typecheck
```

## Configuração (.env.local)

| Variável | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública (SEO, sitemap, Open Graph) |

O formulário de demonstração (`DemoForm`) envia direto do navegador para o [Web3Forms](https://web3forms.com), que entrega no e-mail cadastrado na conta. A access key fica em `src/config/site.ts` (`forms.web3formsAccessKey`) e é pública por design.

## Estrutura

```
src/
  app/                 layout, página, SEO (robots, sitemap), páginas legais
  config/site.ts       nome, descrição, navegação, e-mail, WhatsApp, chave do Web3Forms e redes sociais (rede sem link fica oculta)
  content.ts           funcionalidades e FAQ
  lib/demo-data.ts     dados demonstrativos: todos os totais dos mockups saem daqui
  components/
    layout/            Header, Footer
    sections/          uma seção por arquivo (Hero, Platform, Features, Security, Devices, Audience,
                       Differentials, ProductDemo, Faq, FinalCta, DemoForm)
    mockups/           telas ilustrativas do sistema + molduras de computador, tablet e celular
    ui/                Logo, BrandMark, Button, Tabs, Container, SectionHeading
public/brand/          logos oficiais (WebP), sem alteração
```

## Marca

- Logos: `fullsecondary` no cabeçalho e rodapé, `fullwhite` sobre o gradiente do CTA final.
- O ícone (`BrandMark`) usa os arquivos oficiais `iconblack`, `icongradient` e `iconwhite` em WebP.
- Cores no `globals.css` (`@theme`). O azul principal `#0042bf` e o ciano `#00b8e8` seguem o gradiente da logo; `#0879e8` fica como azul intermediário.
- Tipografia: Sora (títulos) e Instrument Sans (texto), via `next/font`.

## Regras de comunicação

O site só apresenta o que está no escopo: sem preços, planos, clientes, depoimentos, integrações, roadmap ou certificações. As telas são ilustrativas e identificadas como tal ("Tela ilustrativa com dados demonstrativos").

## Antes de publicar

- Substituir o texto das páginas `/politica-de-privacidade` e `/termos-de-uso` pelo texto jurídico oficial.
- Definir `NEXT_PUBLIC_SITE_URL`.
