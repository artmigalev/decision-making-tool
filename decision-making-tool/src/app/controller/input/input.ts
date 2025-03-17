import { Component } from "@view/component/component";
import * as InputStyles from "./input.module.scss";
import RemoteControl from "@controller/remote-control/remote-control";
import { Option } from "@view/main/option/option";




export class Input extends Component {

  constructor(parent:Component){
    super({tag:'input'})
    if(parent instanceof RemoteControl){
      this.createdRemoteInput()
    }else if(parent instanceof Option){

    }


  }

  createdOptionInput(){
    // this.toggleClass(InputStyles[''])
  }

  createdRemoteInput(){
    this.toggleClass(InputStyles['input-remote-control']);
    this.setAttributes("placeholder", "Weight");
  }






  // constructor(text:string) {
  //   super({ tag: "div", className: InputStyles["input-group"] });

  //   this.createInput(text);

  // }
  // createInput(text:string): Component {
  //   const [input, inputWeight, label] = [
  //     new Component({ tag: "input" }),
  //     new Component({ tag: "input", className: InputStyles["input-weight"] }),
  //     new Component({ tag: "label" }),
  //   ];
  //   input.setAttributes("type", "text");
  //   input.setAttributes("autocomplete", "off");
  //   input.setAttributes("required", "");
  //   input.setAttributes("placeholder", "Title");

  //   inputWeight.setAttributes("type", "number");
  //   inputWeight.setAttributes("autocomplete", "off");
  //   inputWeight.setAttributes("required", "");
  //   inputWeight.setAttributes("placeholder", "Weight");

  //   label.setAttributes("for", "name");
  //   label.setText(text);

  //   this.append(label);
  //   this.append(input);
  //   this.append(inputWeight);
  //   return this;
  // }
  // createdRemoteInput(){

  // }
}
