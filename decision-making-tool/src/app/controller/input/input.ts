import { Component } from "@view/component/component";
import * as InputStyles from "./input.module.scss";
// import RemoteControl from "@controller/remote-control/remote-control";
// import { Option } from "@view/main/option/option";

export class Input extends Component {
  constructor(parent?: Component) {
    super({ tag: "input" });

    if (parent) {
      if (parent instanceof Component) {
        this.createdOptionInput();
      }
    }
  }

  createdOptionInput() {
    this.toggleClass(InputStyles.input);
    this.toggleClass(InputStyles["input-title"]);
    this.setAttributes("type", "text");
    this.setAttributes("autocomplete", "off");
    this.setAttributes("required", "");
    this.setAttributes("placeholder", "Title");
  }
  createdInputWeight() {
    this.toggleClass(InputStyles.input);
    this.setAttributes("type", "number");
    this.setAttributes("autocomplete", "off");
    this.setAttributes("required", "");
    this.setAttributes("placeholder", "Weight");
    return this
  }
  createdInputFile(){
    const options: {[key:string]:string} = {
      type : 'file',
      id: 'fileElem',
      multiple:'',
      accept:'image/*',
      style:'display:none'
    }
    Object.keys(options).forEach(key => this.setAttributes(key,options[key]))
    return this
  }


}
