import * as MainStyles from "./main.module.scss";
import { Component } from "@view/component/component";

export class Main extends Component {
  constructor(page: Component) {
    super({ tag: "main", className: MainStyles.main });
    this.append(page);
  }
}
