import { Input } from "../../../controller/input/input";
import { Component } from "@view/component/component";
import * as OptionStyles from "./option.module.scss";

export class Option extends Component {
  option: Component;
  constructor() {
    super({ tag: "div", className: OptionStyles.option });
    this.option = this.createOption();
  }
  createOption(): Component {
    const input = new Input();
    this.append(input);
    return this.option;
  }
}
