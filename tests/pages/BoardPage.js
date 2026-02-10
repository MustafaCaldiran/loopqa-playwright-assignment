class BoardPage {
  constructor(page) {
    this.page = page;
  }

  boardHeading(boardName) {
    return this.page.locator(
      `//h2[normalize-space(text())='${boardName}']`
    );
  }

  cardTitle(cardTitle) {
    return this.page.locator(`//h3[normalize-space(text())='${cardTitle}']`).first();
  }

  cardContainer(cardTitleLocator) {
    return cardTitleLocator.locator(
      "xpath=ancestor::*[self::article or self::div][1]"
    );
  }

  cardInColumn(columnName, cardTitle) {
    return this.page.locator(
      `//h3[normalize-space(text())='${cardTitle}']/ancestor::*[self::section or self::div][.//h2[contains(normalize-space(.),'${columnName}')]][1]`
    );
  }

  async openBoard(boardName) {
    const heading = this.boardHeading(boardName).first();
    await heading.click();
    await heading.waitFor({ state: "visible" });
  }

  async expectTags(cardContainer, tags, expect) {
    for (const tag of tags) {
      await expect(
        cardContainer.getByText(tag, { exact: true }),
        `Tag '${tag}' should exist on card`
      ).toBeVisible();
    }
  }
}

module.exports = { BoardPage };
