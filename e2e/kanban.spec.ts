import { expect, test } from "@playwright/test";

test.describe("Meridian Kanban Board", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads with Meridian branding, 5 columns, and sample cards", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "Meridian" })).toBeVisible();
    await expect(page.getByText("5 columns · 11 active cards")).toBeVisible();

    for (const id of [
      "column-col-backlog",
      "column-col-todo",
      "column-col-in-progress",
      "column-col-review",
      "column-col-done",
    ]) {
      await expect(page.getByTestId(id)).toBeVisible();
    }

    await expect(page.getByText("Audit API rate limiting")).toBeVisible();
    await expect(page.getByText("Maya Lin").first()).toBeVisible();
  });

  test("renames a column inline", async ({ page }) => {
    await page.getByRole("button", { name: "Backlog", exact: true }).click();
    const input = page.getByLabel("Rename Backlog column");
    await input.fill("Ideas");
    await input.press("Enter");

    await expect(page.getByRole("heading", { name: "Ideas" })).toBeVisible();
  });

  test("adds and deletes a card", async ({ page }) => {
    await page.getByRole("button", { name: "Add card to In Progress" }).click();

    const dialog = page.getByRole("dialog");
    await dialog.getByLabel("Title").fill("Deploy staging preview");
    await dialog.getByLabel("Details").fill("Verify environment variables and health check.");
    await dialog.getByLabel("Person Responsible").fill("Jordan Hayes");
    await dialog.getByRole("button", { name: "Add Card" }).click();

    const inProgress = page.getByTestId("column-col-in-progress");
    await expect(inProgress.getByText("Deploy staging preview")).toBeVisible();
    await expect(inProgress.getByText("Jordan Hayes")).toBeVisible();
    await expect(page.getByText("5 columns · 12 active cards")).toBeVisible();

    await page.getByRole("button", { name: "Delete Deploy staging preview", exact: true }).click();
    await expect(inProgress.getByText("Deploy staging preview")).toBeHidden();
    await expect(page.getByText("5 columns · 11 active cards")).toBeVisible();
  });

  test("drags a card from Backlog to To Do", async ({ page }) => {
    const sourceCard = page.getByTestId("card-card-1");
    const targetColumn = page.getByTestId("column-col-todo");

    const sourceBox = await sourceCard.boundingBox();
    const targetBox = await targetColumn.boundingBox();
    expect(sourceBox).not.toBeNull();
    expect(targetBox).not.toBeNull();

    const startX = sourceBox!.x + sourceBox!.width / 2;
    const startY = sourceBox!.y + sourceBox!.height / 2;
    const endX = targetBox!.x + targetBox!.width / 2;
    const endY = targetBox!.y + targetBox!.height / 2;

    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX + 10, startY + 10, { steps: 5 });
    await page.mouse.move(endX, endY, { steps: 15 });
    await page.mouse.up();

    await expect(targetColumn.getByTestId("card-card-1")).toBeVisible();
    await expect(page.getByTestId("column-col-backlog").getByTestId("card-card-1")).toBeHidden();
  });

  test("switches between Day and Night modes", async ({ page }) => {
    const html = page.locator("html");
    await expect(html).not.toHaveClass(/dark/);

    await page.getByRole("button", { name: "Switch to Night mode" }).click();
    await expect(html).toHaveClass(/dark/);

    await page.getByRole("button", { name: "Switch to Day mode" }).click();
    await expect(html).not.toHaveClass(/dark/);
  });
});
