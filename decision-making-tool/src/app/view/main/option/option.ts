// import { Input } from "@controller/input/input";
import { Component } from "@view/component/component";
import * as OptionStyles from "./option.module.scss";
import Button, { BTN_TEXT } from "@controller/button/button";
import { Input } from "@controller/input/input";

export class Option extends Component {
 constructor(parent:Component) {
    super({ tag: "li", className: OptionStyles.option });
    const count = parent.getChild().length === 0 ? ++parent.getChild().length : parent.getChild().length
    this.createOption(count.toString());

  }
  createOption(labelText:string): Component {
    const container = new Component({className:OptionStyles.container})
    const label = new Component({tag:'span',className:OptionStyles.countOption})
    label.setText(labelText)
    const input = new Input(container);
    const inputWeight =new Input().createdInputWeight()
    container.appendChildren([label, input,inputWeight])
    const button = new Button(BTN_TEXT.DELETE as string , this);

    this.appendChildren([container,button]);
    return this
  }
}
