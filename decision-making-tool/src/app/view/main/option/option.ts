// import { Input } from "@controller/input/input";
import { Component } from "@view/component/component";
import * as OptionStyles from "./option.module.scss";
import Button, { BTN_TEXT } from "@controller/button/button";

export class Option extends Component {
  option: Component;
  constructor(parent:Component) {
    super({ tag: "div", className: OptionStyles.option });
    const count = parent.getChild().length === 0 ? ++parent.getChild().length : parent.getChild().length
    this.option = this.createOption(count.toString());

  }
  createOption(labelText:string): Component {
    // const input = new Input(labelText);
    const button = new Button(BTN_TEXT.DELETE as string, this);
    // this.append(input);
    console.log(labelText);
    this.append(button);
    return this.option;
  }
}
