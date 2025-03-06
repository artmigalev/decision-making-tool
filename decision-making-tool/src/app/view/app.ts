import { Header } from "./header/header";
import { Main } from "./main/main";

export class App {
  constructor() {
    this.renderView();
  }
  renderView() {
    const header = new Header();
    const main = new Main();
    console.log(main);
    console.log(header);
    document.body.append(header.getNode()(), main.getNode()());
  }
}
