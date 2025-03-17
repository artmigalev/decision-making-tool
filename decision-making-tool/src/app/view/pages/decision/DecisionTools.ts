import { Component } from "@view/component/component";
import * as DecisionToolsStyles from './DecisionTools.module.scss'
import RemoteControl from "@controller/remote-control/remote-control";
import Router from "@router/router";
import Wheel from "@controller/wheel/wheel";

export default class DecisionTools extends Component{
  router
   constructor(router:Router){
    super({
      className: DecisionToolsStyles["decision-page"],
    });
    this.router = router
    this.renderView()
   }
   renderView(){
    const remotePanel = new RemoteControl(this.router)
    const hint = new Component({tag:'h2', className: 'hint'})
    hint.setText("PRESS START BUTTON");
    const wheel =new Wheel()
    this.appendChildren([remotePanel,hint,wheel])

   }




}