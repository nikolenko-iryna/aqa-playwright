export class Root {
  constructor(page) {
    this.page = page;
  }

  getElement(selector) {
    return this.page.locator(selector);
  }
}
