/**
 * File: mini-pom.js
 * Purpose: Class-based POM thinking without running a browser.
 * Usage: node mini-pom.js
 */
class BasePage {
  constructor(page) {
    this.page = page;
  }
}

class LoginPage extends BasePage {
  async login(username, password) {
    await this.page.fillUsername(username);
    await this.page.fillPassword(password);
    await this.page.clickLogin();
  }
}

const fakePage = {
  async fillUsername(v) { console.log('username', v); },
  async fillPassword(v) { console.log('password', '***'); },
  async clickLogin() { console.log('login clicked'); },
};

await new LoginPage(fakePage).login('standard_user', 'secret_sauce');
