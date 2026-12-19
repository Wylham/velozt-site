import { expect, test } from "@playwright/test";

test("o dashboard da home exibe o painel de Sua empresa", async ({ page }) => {
  await page.goto("/");
  const dashboard = page.locator("#inicio .vitrine");
  await expect(dashboard.getByText("Sua empresa", { exact: true })).toBeVisible();
  await expect(dashboard.getByText("Faturamento", { exact: true }).first()).toBeVisible();
  await expect(dashboard.getByText("738.467", { exact: true })).toBeVisible();
  await expect(dashboard.getByText("Pico às 20h", { exact: true })).toBeVisible();
  await expect(dashboard.locator('[data-slot="sidebar"]')).toHaveCount(0);
  await expect(dashboard.getByText("Cantina Bella", { exact: true })).toHaveCount(0);
});

test("Soluções abre com o mouse e o clique mantém o menu aberto", async ({ page }) => {
  const documents: string[] = [];
  page.on("request", (request) => {
    if (request.resourceType() === "document") documents.push(request.url());
  });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "Entrar", exact: true })).toBeVisible();
  const trigger = page.getByRole("button", { name: "Soluções" });
  await trigger.hover();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await trigger.click();
  await expect(trigger).toHaveAttribute("aria-expanded", "true");
  await page.locator("#menu-solucoes").getByRole("link", { name: /Salão e mesas/ }).click();
  await expect(page).toHaveURL("/solucoes/salao-e-mesas");
  await expect(page.locator("#visao-geral")).toBeVisible();
  await expect(trigger).toHaveAttribute("aria-expanded", "false");

  await page.getByRole("link", { name: "Restaurantes e self-service" }).click();
  await expect(page).toHaveURL("/#segmentos");
  await expect(page.locator("#publico-titulo")).toBeInViewport();
  expect(documents).toHaveLength(1);
});

test("os dispositivos mostram as telas do PDV dentro das molduras, carregadas sob demanda", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/");
  const section = page.locator('section[aria-labelledby="dispositivos-titulo"]');
  const frames = section.locator('img[src*="dispositivos"]');
  await expect(frames).toHaveCount(3);
  expect(await frames.evaluateAll((elements) => elements.every((image) => (image as HTMLImageElement).loading === "lazy"))).toBe(true);
  await section.scrollIntoViewIfNeeded();
  // As telas são desenhadas em HTML dentro das molduras: o texto do PDV aparece de verdade.
  await expect(section.getByText("Mesas abertas").first()).toBeVisible();
  await expect.poll(() => frames.evaluateAll(
    (elements) => elements.every((image) => {
      const img = image as HTMLImageElement;
      return img.naturalWidth > 0 && decodeURIComponent(img.currentSrc).includes("/dispositivos/");
    }),
  )).toBe(true);
});

test("a foto da solução preserva os rótulos nas bordas em uma tela de 1024px", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/solucoes/salao-e-mesas");
  const photo = page.getByRole("img", { name: "Equipe atendendo mesas em restaurante" });
  await photo.evaluate((img: HTMLImageElement) => img.decode());
  const { ratio, src } = await photo.evaluate((img: HTMLImageElement) => ({
    ratio: img.clientWidth / img.clientHeight,
    src: img.currentSrc,
  }));
  expect(ratio).toBeCloseTo(1.5, 2);
  const params = new URL(src).searchParams;
  expect(params.get("url")).toBe("/images/solucoes/salao-e-comandas.jpg");
  expect(Number(params.get("w"))).toBeGreaterThanOrEqual(1024);
  expect(Number(params.get("q"))).toBeGreaterThanOrEqual(90);
});

test("uma falha de rede na ilustração preserva a página e permite recuperar a tela", async ({ page, context }) => {
  await page.goto("/plataforma");
  await context.setOffline(true);
  const failed = page.waitForEvent("requestfailed", (request) => request.resourceType() === "script");
  const panel = page.locator("#feat-panel");
  await panel.scrollIntoViewIfNeeded();
  await failed;
  await page.getByRole("tab", { name: "Cardápio e produtos" }).click();
  await expect(panel.getByRole("heading", { level: 3 })).toContainText("produtos");
  await context.setOffline(false);
  await page.getByRole("tab", { name: "Mesas", exact: true }).click();
  await expect(panel.getByText("Mesas abertas").first()).toBeVisible();
});

test("o endereço antigo de Salão e comandas leva a Salão e mesas", async ({ page }) => {
  await page.goto("/solucoes/salao-e-comandas");
  await expect(page).toHaveURL("/solucoes/salao-e-mesas");
});

test("em conexão lenta a página atual permanece disponível até a próxima abrir", async ({ page }) => {
  await page.goto("/");
  let release!: () => void;
  const response = new Promise<void>((resolve) => { release = resolve; });
  await page.route("**/planos?*", async (route) => {
    await response;
    await route.continue();
  });
  const status = page.getByRole("status").filter({ hasText: "Carregando página" });
  try {
    await page.getByRole("link", { name: "Preço", exact: true }).click();
    await expect(status).toBeVisible();
    await expect(page.locator("#inicio")).toBeVisible();
  } finally {
    release();
  }
  await expect(page).toHaveURL("/planos");
  await expect(status).toHaveCount(0);
});

test.describe("celular", () => {
  test.use({ viewport: { width: 360, height: 640 }, isMobile: true, hasTouch: true });

  test("a comparação inteira fica visível mesmo quando é mais alta que a tela", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
    const comparison = page.locator("#comparar");
    await comparison.scrollIntoViewIfNeeded();
    await expect(comparison).toHaveAttribute("data-scroll-in-view", "");
    await expect(comparison).toHaveCSS("animation-name", "rise");
    // Playwright considera um bloco transparente como visível.
    await expect(comparison).toHaveCSS("opacity", "1");
    await expect(comparison.getByRole("article")).toHaveCount(3);
    await page.getByRole("radio", { name: /Anual/ }).tap();
    await expect(page.getByRole("radio", { name: /Anual/ })).toBeChecked();
  });

  test("o menu fecha e mostra o topo da página de destino", async ({ page }) => {
    await page.goto("/");
    const menu = page.locator("#menu-mobile");
    await page.getByRole("button", { name: "Abrir menu" }).tap();
    await expect(menu.getByRole("button", { name: "Entrar", exact: true })).toBeVisible();
    await menu.getByRole("button", { name: "Soluções" }).tap();
    await menu.getByRole("link", { name: "Diferenciais" }).tap();
    await expect(page).toHaveURL("/diferenciais");
    await expect(menu).toBeHidden();
    await expect(page.locator("#diferenciais-titulo")).toBeInViewport();
    await expect(page.getByRole("button", { name: "Abrir menu" })).toBeInViewport();
    await page.getByRole("button", { name: "Abrir menu" }).tap();
    await menu.getByRole("link", { name: "Contato" }).tap();
    await expect(page.getByRole("form", { name: "Solicitar demonstração" })).toBeVisible();
  });
});
