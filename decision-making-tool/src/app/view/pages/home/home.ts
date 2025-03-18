import { Component } from "@view/component/component";

import * as HomeStyles from "./home.module.scss";
import Button, { BTN_TEXT } from "@controller/button/button";
import { Option } from "@view/main/option/option";

export default class Home extends Component {

  constructor() {
    super({
      tag: "div",
      className: HomeStyles["home-page"],
    });
    this.createdOptions();
    this.createdBtns();
  }
  createdOptions() {
    const containerOption = new Component({
      tag:'ul',
      className: HomeStyles["container-option"],
    });

    const option = new Option(containerOption);
    containerOption.append(option);
    this.append(containerOption);
  }
  createdBtns() {
    const containerButtons = new Component({
      tag: "div",
      className: HomeStyles["container-buttons"],
    });
    Object.keys(BTN_TEXT).forEach((key: string) => {
      if (key !== "SAVE_LOADS" && key !== "DELETE") {
        const btn = new Button(BTN_TEXT[key] as string, this,);
        this.append(btn);
      } else if (key === "SAVE_LOADS") {
        Object.keys(BTN_TEXT.SAVE_LOADS as { [key: string]: string }).forEach(
          (str: string) => {
            const btn = new Button(
              (BTN_TEXT.SAVE_LOADS as { [key: string]: string })[str],
              this,
            );
            containerButtons.append(btn);
          },
        );
      }
    });
    this.append(containerButtons);
  }
}
