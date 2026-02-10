const { test, expect } = require("@playwright/test");
const { LoginPage } = require("./pages/LoginPage");
const { BoardPage } = require("./pages/BoardPage");
const CASES = require("./data/cases.json");

// One loop generates one Playwright test per data row.
test.describe("Data-driven board validation", () => {
  for (const testCase of CASES) {
    test(testCase.name, async ({ page }) => {
      const loginPage = new LoginPage(page);
      const boardPage = new BoardPage(page);

      await loginPage.goto();
      await loginPage.login("admin", "password123");
      await loginPage.waitForBoardHome();

      await boardPage.openBoard(testCase.board);

      const cardTitle = boardPage.cardTitle(testCase.cardTitle);
      await expect(
        boardPage.cardInColumn(testCase.column, testCase.cardTitle),
        `Card '${testCase.cardTitle}' should be in column '${testCase.column}'`
      ).toBeVisible();
      await expect(cardTitle, `Card '${testCase.cardTitle}' should exist`).toBeVisible();
      await boardPage.expectTags(
        boardPage.cardContainer(cardTitle),
        testCase.tags,
        expect
      );
    });
  }
});

async function fillByLabelOrPlaceholder(page, name, value) {
  const byLabel = page.getByLabel(name).first();
  if (await byLabel.isVisible().catch(() => false)) {
    await byLabel.fill(value);
    return;
  }

  const byPlaceholder = page.getByPlaceholder(name).first();
  await expect(byPlaceholder).toBeVisible();
  await byPlaceholder.fill(value);
}
