
import { createDriver } from "../config/browser.js";
import { expect } from "chai";

describe("FashionAI Login Testing", function () {
  let driver;

  before(async function () {
    driver = await createDriver();
    await driver.get(
      process.env.BASE_URL || "http://localhost:8000/"
    );
  });

  it("should open FashionAI website", async function () {
    const title = await driver.getTitle();
    expect(title).to.not.equal("");
  });

  it("should load the application page", async function () {
    const url = await driver.getCurrentUrl();
    expect(url).to.include("localhost");
  });

  after(async function () {
    if (driver) await driver.quit();
  });
});
