import { EventData, Frame, Observable } from "@nativescript/core";



class Contador extends Observable {
  private _contador: number = 0;

  constructor() {
    super();
    this.set("contador", this._contador);
  }

  incrementar() {
    this._contador++;
    this.set("contador", this._contador);
  }

  volver() {
    Frame.topmost().goBack();
  }
}

export function onNavigatingTo(args: EventData) {
  const page: any = args.object;
  page.bindingContext = new Contador();
}
