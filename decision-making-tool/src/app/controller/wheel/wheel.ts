import { Component } from "@view/component/component";
import * as CanvasStyles from "./wheel.module.scss"
export default class Wheel extends Component {
  // options;
  constructor() {
    super({ tag: "canvas", className: CanvasStyles.canvas });
    this.createdWheel();
  }
  createdWheel() {
    const canvas = this.getNode()();
    if (canvas instanceof HTMLCanvasElement) {
      const context = canvas.getContext("2d");
      if (context === null) {
        throw Error("context === null");
      } else {
        context.strokeStyle = "red";

        context.beginPath()
        context.arc(150,75,50,0 , Math.PI *2,true)
        context.closePath()
        context.arc(150,75,60,0 , Math.PI *2,false)
        
        context.stroke();


        //
      }
    } else {
      console.error("Node is not a canvas element");
    }

    return;
  }
}
