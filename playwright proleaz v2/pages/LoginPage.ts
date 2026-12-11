import { Locator, Page } from '@playwright/test';


export class LoginPage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator('#txtusr');
    this.passwordInput = page.locator('#txtpswd');
    this.loginButton = page.locator('#btnlogin');
  }

  async goto(url = 'https://service-training.proleaz.com/Login/Index'): Promise<void> {
    await this.page.goto(url);
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    
  }
}
