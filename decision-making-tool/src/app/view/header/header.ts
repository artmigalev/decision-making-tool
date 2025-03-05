import * as HeaderStyles from "./header.module.scss";
import { Component } from "@component/component";

export class Header extends Component {
  header: Component;
  constructor() {
    super({ tag: "header", className: HeaderStyles.header });
    this.header = this.createHeader();
  }
  createHeader(): Component {
    const title = new Component({ tag: "h1", className: HeaderStyles.title });
    title.setText("Decision Making Tool");
    this.append(title);
    return this.header;
  }
}
