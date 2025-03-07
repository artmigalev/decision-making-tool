import { Input } from "@controller/input/input";
import { Component } from "@view/component/component";
import * as OptionStyles from "./option.module.scss";
import Button, { BTN_TEXT } from "@controller/button/button";

export class Option extends Component {
  option: Component;
  constructor() {
    super({ tag: "div", className: OptionStyles.option });
    this.option = this.createOption();
  }
  createOption(): Component {
    const input = new Input();
    const button = new Button(BTN_TEXT.DELETE as string, this);
    this.append(input);
    this.append(button);
    return this.option;
  }
}
