import * as MainStyles from "./main.module.scss";
import { Component } from "@view/component/component";
import { Option } from "./option/option";
import Button, { BTN_TEXT } from "@controller/button/button";

export class Main extends Component {
  main: Component;
  constructor() {
    super({ tag: "main", className: MainStyles.main });
    this.main = this.createMain();
  }
  createMain(): Component {
    const containerOption = new Component({
      className: MainStyles["container-option"],
    });

    const option = new Option();
    containerOption.append(option);
    this.append(containerOption);

    const containerButtons = new Component({
      tag: "div",
      className: MainStyles["container-buttons"],
    });
    this.createdBtns();

    this.append(containerButtons);

    return this.main;
  }

  createdBtns() {
    const containerButtons = new Component({
      tag: "div",
      className: MainStyles["container-buttons"],
    });
    Object.keys(BTN_TEXT).forEach((key: string) => {
      if (key !== "SAVE_LOADS" && key !== "DELETE") {
        const btn = new Button(BTN_TEXT[key] as string, this);
        this.append(btn);
      } else if (key === "SAVE_LOADS") {
        Object.keys(BTN_TEXT.SAVE_LOADS as { [key: string]: string }).forEach(
          (str: string) => {
            console.log(str);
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
