import { expect, test } from "@playwright/test";

const solutions = ["salao-e-mesas", "pedidos-e-producao", "caixa-e-pagamentos", "gestao-e-relatorios"];

test.describe("jornadas no celular", () => {
  test.use({ viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true });

  for (const slug of solutions) {
    test(`os recortes de ${slug} cabem na jornada em uma tela de 320px`, async ({ page }) => {
      await page.goto(`/solucoes/${slug}`);
      await page.evaluate(() => document.fonts.ready);

      const journey = page.locator('section[aria-labelledby="jornada"]');
      const crops = journey.locator("[inert][aria-hidden=true]");
      await expect(crops).toHaveCount(3);

      expect(await journey.evaluate((section) => section.scrollWidth)).toBeLessThanOrEqual(320);
      expect(await crops.evaluateAll((stages) => stages.map((stage) => stage.scrollWidth - stage.clientWidth))).toEqual([0, 0, 0]);
    });
  }
});

test("a gaveta fiscal mostra os pagamentos e as ações da venda", async ({ page }) => {
  await page.goto("/plataforma#funcionalidades");
  await page.getByRole("tab", { name: "Emissão fiscal" }).click();

  const screen = page.getByRole("tabpanel", { name: "Emissão fiscal" }).locator(".vitrine");
  const change = screen.getByText("Troco", { exact: true });
  const coupons = screen.getByText("Cupons", { exact: true });
  await expect(coupons).toBeVisible();
  await expect(change).toBeVisible();
  await page.evaluate(() => document.fonts.ready);

  const { paymentBottom, footerTop } = await change.evaluate((label, button) => ({
    paymentBottom: label.parentElement!.getBoundingClientRect().bottom,
    footerTop: button!.parentElement!.getBoundingClientRect().top,
  }), await coupons.elementHandle());
  expect(paymentBottom).toBeLessThan(footerTop);
});
