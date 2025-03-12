import { Component } from "@view/component/component"

export type URL = {name:string, callback: Component}

export default class Router{

  navigate(url:URL){
    const {name, callback} =url
    history.pushState('',name)
    return callback

  }
  parseUrl(){

  }

}