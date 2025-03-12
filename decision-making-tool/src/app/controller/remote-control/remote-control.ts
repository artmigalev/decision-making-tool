// import Button from "@controller/button/button";
// import { Input } from "@controller/input/input";
// import { Component } from "@view/component/component";
// import * as RemoteControlStyles from "./remote-control.module.scss";

// export default class RemoteControl extends Component {
//   constructor() {
//     super({ tag: "div", className: RemoteControlStyles["remote-control"] });
//     this.createdView();
//   }
//   createdView() {
//     const remoteHeader = new Component({
//       tag: "div",
//       className: RemoteControlStyles["remote-control__header"],
//     });

//     const durationBtn = new Input();
//     durationBtn.getChild()[1].destroy();
//     durationBtn.getChild()[1].setAttributes("placeholder", "sec");
//     const backBtn = new Button("", this);
//     const muteBtn = new Button("", this);
//     remoteHeader.appendChildren([durationBtn, backBtn, muteBtn]);
//     const startBtn = new Button("", this);
//     this.append(remoteHeader);
//     this.append(startBtn);
//   }
// }
