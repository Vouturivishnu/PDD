import { BasePage } from './base.page.js';

export class QueuePage extends BasePage {
  async detailsVisible() {
    return this.visible(await this.byText(process.env.QUEUE_DETAILS_LABEL));
  }

  async joinQueue() {
    await this.tap(await this.byId(process.env.JOIN_QUEUE_BUTTON_ID));
  }

  async tokenVisible() {
    return this.visible(await this.byId(process.env.TOKEN_VIEW_ID));
  }

  async queuePositionVisible() {
    return this.visible(await this.byText(process.env.QUEUE_POSITION_LABEL));
  }

  async cancelToken() {
    await this.tap(await this.byId(process.env.CANCEL_TOKEN_BUTTON_ID));
    if (process.env.CANCEL_CONFIRM_BUTTON_ID?.trim()) {
      await this.tap(await this.byId(process.env.CANCEL_CONFIRM_BUTTON_ID));
    }
  }
}
