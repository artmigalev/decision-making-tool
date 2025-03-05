import { Component } from "@view/component/component";
import * as InputStyles from "./input.module.scss";

export class Input extends Component {
  input: Component;
  constructor() {
    super({ tag: "div", className: InputStyles["input-group"] });
    this.input = this.createInput();
  }
  createInput(): Component {
    const [input, label] = [
      new Component({ tag: "input" }),
      new Component({ tag: "label" }),
    ];
    input.setAttributes("type", "text");
    input.setAttributes("autocomplete", "off");
    input.setAttributes("required",'');
    label.setAttributes("for", 'name');
    label.setText("Name");
    this.append(input);
    this.append(label);

    return this.input;
  }
}
