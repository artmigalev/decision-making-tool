import { Component } from "@view/component/component";
import * as InputStyles from "./input.module.scss";

export class Input extends Component {
  constructor(text:string) {
    super({ tag: "div", className: InputStyles["input-group"] });

    this.createInput(text);

    console.log();
  }
  createInput(text:string): Component {
    const [input, inputWeight, label] = [
      new Component({ tag: "input" }),
      new Component({ tag: "input", className: InputStyles["input-weight"] }),
      new Component({ tag: "label" }),
    ];
    input.setAttributes("type", "text");
    input.setAttributes("autocomplete", "off");
    input.setAttributes("required", "");
    input.setAttributes("placeholder", "Title");

    inputWeight.setAttributes("type", "number");
    inputWeight.setAttributes("autocomplete", "off");
    inputWeight.setAttributes("required", "");
    inputWeight.setAttributes("placeholder", "Weight");

    label.setAttributes("for", "name");
    label.setText(text);

    this.append(label);
    this.append(input);
    this.append(inputWeight);
    return this;
  }

}
