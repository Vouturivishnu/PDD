import { BasePage } from './base.page.js';

export class AuthPage extends BasePage {
  async welcomeVisible() {
    return this.visible(await this.byText(process.env.WELCOME_LABEL));
  }

  async loginVisible() {
    return this.visible(await this.byText(process.env.LOGIN_LABEL));
  }

  async guestButton() {
    return this.byId(process.env.GUEST_BUTTON_ID);
  }

  async continueAsGuest() {
    await this.tap(await this.guestButton());
  }

  async login(email, password) {
    await this.type(await this.byId(process.env.EMAIL_FIELD_ID), email);
    await this.type(await this.byId(process.env.PASSWORD_FIELD_ID), password);
    await this.tap(await this.byId(process.env.LOGIN_BUTTON_ID));
  }
}
