const BrowserHistory = require("./browserHistory");

let history;

beforeEach(function () {
  history = new BrowserHistory();
});

describe("basic navigation", function () {
  it("visits pages and navigates back and forward", function () {
    history.visit("Google");
    expect(history.currentPage()).toBe("Google");
    history.visit("Yahoo");
    history.visit("EBay");
    expect(history.currentPage()).toBe("EBay");

    expect(history.back()).toBe("Yahoo");
    expect(history.back()).toBe("Google");
    expect(history.back()).toBe(null);

    expect(history.forward()).toBe("Yahoo");
    expect(history.forward()).toBe("EBay");
    expect(history.forward()).toBe(null);
  });
});

describe("visit clears forward history", function () {
  it("visit after going back clears forward stack", function () {
    history.visit("A");
    history.visit("B");
    history.visit("C");
    expect(history.currentPage()).toBe("C");

    expect(history.back()).toBe("B"); // now at B
    history.visit("D"); // forward history should be cleared
    expect(history.currentPage()).toBe("D");
    expect(history.forward()).toBe(null);

    expect(history.back()).toBe("B");
    expect(history.forward()).toBe("D");
  });
});

describe("edge cases", function () {
  it("handles empty history gracefully", function () {
    expect(history.currentPage()).toBe(null);
    expect(history.back()).toBe(null);
    expect(history.forward()).toBe(null);
  });
});
