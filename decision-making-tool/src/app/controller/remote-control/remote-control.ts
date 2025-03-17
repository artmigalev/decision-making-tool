import { Component } from "@view/component/component";
import * as RemoteControlStyles from "./remote-control.module.scss";
import Button from "@controller/button/button";
import Router from "@router/router";
import { Input } from "@controller/input/input";
export default class RemoteControl extends Component {
  router;
  constructor(router: Router) {
    super({ tag: "div", className: RemoteControlStyles["card"] });
    this.router = router;
    this.createdView();
  }
  createdView() {
    const btnsContainer = new Component({
      className: RemoteControlStyles["btns-container"],
    });
    const btnBack = new Button(this.getBtnsPath()[0], this, this.router);
    const btnVolume = new Button(this.getBtnsPath()[1],this,this.router)

    const container= new Component({className:RemoteControlStyles.container})
    const btnWeight = new Button(this.getBtnsPath()[2], this, this.router);
    const inputWeight =new Input(this)


    container.appendChildren([btnWeight,inputWeight])

    btnsContainer.appendChildren([btnBack,btnVolume,container]);

    const btnPlay = new Button(this.getBtnsPath()[3],this,this.router)
    btnPlay.setAttributes('style', 'width:100%')
    this.append(btnsContainer);
    this.append(btnPlay)
  }
  getBtnsPath() {
    return [
      "/assets/svg/hand-point-left-solid.svg",
      "/assets/svg/volume-high-solid.svg",
      "/assets/svg/hourglass-regular.svg",
      "/assets/svg/play-solid.svg",
    ];
  }
}
