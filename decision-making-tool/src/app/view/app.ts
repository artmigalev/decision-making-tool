import Router from "./../router/router";
import { Header } from "./header/header";
import { Main } from "./main/main";
import { Component } from "./component/component";
import Home from "./pages/home/home";
import DecisionTools from "./pages/decision/DecisionTools";

export class App {
  header;
  main: Component;
  router:Router;
  constructor() {
    this.header = new Header();
    const routes = this.routesCreated();
    this.router = new Router(routes);
    this.main = new Main(this.router.navigate(routes[0]));


    document.body.append(this.header.getNode()(), this.main.getNode()());
  }

  routesCreated() {
    return [
      { name: "/home", callback: () => new Home() },
      { name: "/decision-tool", callback: () => new DecisionTools(this.router) },
    ];
  }
  
}
