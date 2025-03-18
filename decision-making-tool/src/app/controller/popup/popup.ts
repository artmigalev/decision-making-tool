import { Component } from "@view/component/component";
import * as modalStyles from "./popup.module.scss";

export default class Popup extends Component {
  constructor() {
    super({ tag: "dialog", className: modalStyles.modal });
    this.addingOption();
    this.addListener("click", () => this.destroy());
  }
  createdModalView() {}
  addingOption() {
    const text = new Component({
      tag: "h2",
      className: modalStyles["txt-modal"],
    });
    text.setText("Adding more Option");
    this.append(text);
  }
  open() {
    const node = this.getNode()();
    if (node instanceof HTMLDialogElement) {
      document.body.appendChild(node);
      node.showModal();
    } else {
      throw Error("node is not HTMLdialog ");
    }
  }

}
