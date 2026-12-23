export class BasePage {
  constructor(driver) {
    this.driver = driver;
  }

  async byId(id) {
    if (!id) throw new Error('Accessibility ID is empty. Configure the matching .env variable.');
    return this.driver.$(`~${id}`);
  }

  async byText(text) {
    if (!text) throw new Error('Text selector is empty. Configure the matching .env variable.');
    return this.driver.$(`android=new UiSelector().textContains(${JSON.stringify(text)})`);
  }

  async visible(element, timeout = 15000) {
    await element.waitForDisplayed({ timeout });
    return element.isDisplayed();
  }

  async tap(element, timeout = 15000) {
    await element.waitForDisplayed({ timeout });
    await element.click();
  }

  async type(element, value, timeout = 15000) {
    await element.waitForDisplayed({ timeout });
    await element.setValue(value);
  }
}
