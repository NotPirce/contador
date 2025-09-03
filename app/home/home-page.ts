import { EventData, Frame, Observable } from "@nativescript/core";

class HomeViewModel extends Observable {
  constructor() {
    super();
  }

  irAlContador() {
    Frame.topmost().navigate({
      moduleName: "counter/counter-page",
      animated: true,
      transition: { name: "slideLeft" },
    });
  }
}

export function onNavigatingTo(args: EventData) {
  const page: any = args.object;
  page.bindingContext = new HomeViewModel();
}
