import { Component } from "@view/component/component";
import * as ButtonStyles from "./button.module.scss";
import { Option } from "@view/main/option/option";
import Router from "../../router/router";
import RemoteControl from "@controller/remote-control/remote-control";
import { App } from "@view/app";
import Home from "@view/pages/home/home";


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
  router?;
  constructor(text: string, parent: Component, router?: Router) {
    super({
      tag: "button",
    });
    this.router = router;
    if (parent instanceof Home) {
      this.toggleClass(ButtonStyles.button);
      const span = new Component({
        tag: "span",
        className: ButtonStyles["btn-text"],
      });
      text.toLocaleLowerCase() === "delete"
        ? this.toggleClass(ButtonStyles["btn-delete"])
        : false;
      span.setText(text);
      this.append(span);
    } else if (parent instanceof RemoteControl) {
      this.toggleClass(ButtonStyles["btn-control"]);
      this.createdBtnControl(text);
    }

    const option = parent;
    this.switchText(text, option);
  }

  createdBtnControl(url: string) {
    const object = new Component({ tag: "object", className: ButtonStyles['btn-svg'] });
    object.setAttributes("data", url);
    object.setAttributes("type", "image/svg+xml");
    this.append(object);
  }

  onClickDestroy(parent: Component) {
    this.addListener("click", () => {
      parent.destroy();
    });
  }

  addingOption(parent: Component) {
    this.addListener("click", () => {
      const parentNode = parent.getChild()[0];
      parent.getChild()[0].append(new Option(parentNode));

      return;
    });
  }
  onClick() {}

  switchText(text: string, parent: Component) {
    switch (text) {
      case BTN_TEXT.DELETE:
        this.onClickDestroy(parent);
        break;
      case BTN_TEXT.ADD_OPTION:
        this.addingOption(parent);
        break;
      case BTN_TEXT.PASTE_LIST:
        // this.onClickDestroy(parent);
        break;
      case BTN_TEXT.CLEAR_LIST:
        this.addListener("click", () => {
          parent.getChild()[0].removeChildren();
        });
        break;
      case BTN_TEXT.SAVE:
        // this.onClickDestroy(parent);
        break;
      case BTN_TEXT.LOAD:
        // this.onClickDestroy(parent);
        break;
      case BTN_TEXT.START:
        this.addListener("click", () => {
          const optionContainer = parent.getChild()[0].getChild();
          const optionsArray = optionContainer.filter(
            (opt) => opt instanceof Option,
          );

          optionsArray.length < 2
            ? alert("ДОбавь options") //to do!!!!! заменить на  popup
            : parent.removeChildren();
          this.router?.navigate(new App().routesCreated()[1]);
        });
        break;
      default:
        break;
    }
  }
}
