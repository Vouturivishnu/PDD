import { BasePage } from './base.page.js';

export class DiscoveryPage extends BasePage {
  async screenVisible() {
    return this.visible(await this.byText(process.env.DISCOVERY_SCREEN_LABEL));
  }

  async openFirstConfiguredService() {
    await this.tap(await this.byId(process.env.SERVICE_ITEM_ID));
  }
}
