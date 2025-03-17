import { Component } from "@view/component/component";
import * as DecisionToolsStyles from './DecisionTools.module.scss'
import RemoteControl from "@controller/remote-control/remote-control";
import Router from "@router/router";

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

    this.append(remotePanel)
   }




}