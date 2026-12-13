import { Root } from "./root.js";

export class GaragePage extends Root {
  constructor(page) {
    super(page);
  }
  get pageTitle() {
    return this.getElement(".panel-page_heading h1");
  }

  get profileDropdown() {
    return this.getElement("#userNavDropdown");
  }
   async open() {
    await this.page.goto("/panel/garage");
  }
}
