let instance = null;

class Session {
  constructor() {
    if (instance) return instance;
    this.user = null;
    instance = this;
  }

  setUser(user) {
    this.user = user;
    sessionStorage.setItem("user", user);
  }

  getUser() {
    return this.user || sessionStorage.getItem("user");
  }

  logout() {
    sessionStorage.removeItem("user");
    this.user = null;
  }
}

export default new Session();