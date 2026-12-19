import { expect, test } from "@playwright/test";

test("Relatórios e acompanhamento mostra o relatório do PDV", async ({ page }) => {
  await page.goto("/plataforma#funcionalidades");
  const label = "Relatórios e acompanhamento";
  await page.getByRole("tab", { name: label }).click();

  const screen = page.getByRole("tabpanel", { name: label }).locator(".vitrine");
  await expect(screen.getByText("Relatório", { exact: true })).toBeVisible();
  await expect(screen.getByText("Vendas por período", { exact: true })).toBeVisible();
  await expect(screen.getByText("Esperado agora", { exact: true })).toBeVisible();
  await expect(screen.getByText("Dashboard", { exact: true })).toHaveCount(0);
  await page.evaluate(() => document.fonts.ready);

  await expect(screen.locator("main section")).toHaveCount(6);
  const { reportBottom, lastCardBottom } = await screen.evaluate((element) => ({
    reportBottom: element.getBoundingClientRect().bottom,
    lastCardBottom: Math.max(...Array.from(element.querySelectorAll("main section"), (card) => card.getBoundingClientRect().bottom)),
  }));
  expect(lastCardBottom).toBeLessThan(reportBottom);
});

test("a prévia do cardápio troca de categoria no celular", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/plataforma#funcionalidades");
  const label = "Cardápio e produtos";
  await page.getByRole("tab", { name: label }).click();

  const feature = page.getByRole("tabpanel", { name: label });
  const menu = feature.getByRole("region", { name: "Cantina Bella" });
  await expect(menu.getByRole("tabpanel", { name: "Pratos" })).toContainText("Filé à parmegiana");
  await menu.getByRole("tab", { name: "Bebidas" }).click();
  await expect(menu.getByRole("tabpanel", { name: "Bebidas" })).toContainText("Suco de laranja");
  await menu.getByRole("tab", { name: "Bebidas" }).press("ArrowRight");
  await expect(menu.getByRole("tabpanel", { name: "Sobremesas" })).toContainText("Tiramisù");
});
