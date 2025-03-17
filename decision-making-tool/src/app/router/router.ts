import { Component } from "@view/component/component";

export type URL = { name: string; callback: () => Component };

export default class Router {
  routes: URL[];

  constructor(routes: URL[]) {
    this.routes = routes;
    // window.onpopstate = this.handlePopState.bind(this);
  }

  navigate(url: URL) {
    const { name, callback } = url;
    history.pushState({}, "", name);
    return callback();
  }

  handlePopState() {
    const path = window.location.pathname;
    console.log(path);
    const route = this.routes.find((route) => route.name === path);
    if (route) {
      route.callback();
    }
  }

}
