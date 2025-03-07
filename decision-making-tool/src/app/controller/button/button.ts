import { Component } from "@view/component/component";
import * as ButtonStyles from "./button.module.scss";
type btnText = { [key: string]: string | { [key: string]: string } };
export const BTN_TEXT: btnText = {
  DELETE: "DELETE",
  ADD_OPTION: "Add Option",
  PASTE_LIST: "Paste List",
  CLEAR_LIST: "Clear List",
  SAVE_LOADS: {
    SAVE: "Save list to file",
    LOAD: "Load list from file",
  },
  START: "Start",
};

export default class Button extends Component {
  constructor(text: string, parent: Component) {
    super({ tag: "button", className: ButtonStyles.button });
    const span = new Component({
      tag: "span",
      className: ButtonStyles["btn-text"],
    });
    span.setText(text);
    this.append(span);
    const option = parent;
    text === BTN_TEXT.DELETE ? this.onClickDestroy(option) : this.onClick();
  }
  onClickDestroy(option: Component) {
    this.addListener("click", () => {
      option.destroy();
    });
  }
  onClick() {}
}
