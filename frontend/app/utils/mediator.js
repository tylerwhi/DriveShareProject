class Mediator {
  constructor() {
    this.components = {};
  }

  register(name, component) {
    this.components[name] = component;
  }

  notify(event) {
    if (event === "login") {
      if (this.components.navbar) {
        this.components.navbar.update();
      }
    }
  }
}

export default new Mediator();