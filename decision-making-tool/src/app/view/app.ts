import Router from "./../router/router";
import { Header } from "./header/header";
import { Main } from "./main/main";
import { Component } from "./component/component";
import Home from "./pages/home/home";
import DecisionTools from "./pages/decision/DecisionTools";

export class App {
  header;
  main: Component;
  constructor() {
    this.header = new Header();
    const routes = this.routesCreated();
    const router = new Router();
    this.main = router.navigate(routes[0]);

    document.body.append(this.header.getNode()(), this.main.getNode()());
  }

  routesCreated() {
    return [
      {
        name: "/home",
        callback: this.renderPage(new Home()),
      },
      {
        name: "/decision-tool",
        callback: this.renderPage(new DecisionTools()),
      },
    ];
  }
  renderPage(page: Component) {
    return new Main(page);
  }
}
