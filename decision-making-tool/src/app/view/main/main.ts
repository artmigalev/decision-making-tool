import * as MainStyles from "./main.module.scss";
import { Component } from "@view/component/component";
import { Option } from "./option/option";

export class Main extends Component {
  main: Component;
  constructor() {
    super({ tag: "main", className: MainStyles.main });
    this.main = this.createMain();
  }
  createMain(): Component {
    const container = new Component({
      className: MainStyles["container-option"],
    });

    const option = new Option();
    container.append(option);
    this.append(container);
    return this.main;
  }
}
