const Deque = require("./deque");

let deque;

beforeEach(function () {
  deque = new Deque();
});

describe("addToBack", function () {
  it("places the value at the end of the deque and returns undefined", function () {
    expect(deque.addToBack(10)).toBe(undefined);
    expect(deque.front.val).toBe(10);
    expect(deque.back.val).toBe(10);
    deque.addToBack(100);
    expect(deque.front.val).toBe(10);
    expect(deque.back.val).toBe(100);
    deque.addToBack(1000);
    expect(deque.front.val).toBe(10);
    expect(deque.back.val).toBe(1000);
  });
});

describe("addToFront", function () {
  it("places the value at the front of the deque and returns undefined", function () {
    expect(deque.addToFront(10)).toBe(undefined);
    expect(deque.front.val).toBe(10);
    expect(deque.back.val).toBe(10);
    deque.addToFront(100);
    expect(deque.front.val).toBe(100);
    expect(deque.back.val).toBe(10);
    deque.addToFront(1000);
    expect(deque.front.val).toBe(1000);
    expect(deque.back.val).toBe(10);
  });
});

describe("removeFromFront", function () {
  it("returns the value of the node removed", function () {
    deque.addToBack(10);
    deque.addToBack(100);
    deque.addToBack(1000);
    let removed = deque.removeFromFront();
    expect(removed).toBe(10);
    expect(deque.size).toBe(2);
    deque.removeFromFront();
    deque.removeFromFront();
    expect(deque.size).toBe(0);
  });

  it("throws an error if the deque is empty", function () {
    expect(() => deque.removeFromFront()).toThrow(Error);
  });
});

describe("removeFromBack", function () {
  it("returns the value of the node removed from back", function () {
    deque.addToFront(10);
    deque.addToFront(100);
    deque.addToFront(1000);
    let removed = deque.removeFromBack();
    expect(removed).toBe(10);
    expect(deque.size).toBe(2);
    deque.removeFromBack();
    deque.removeFromBack();
    expect(deque.size).toBe(0);
  });

  it("throws an error if the deque is empty", function () {
    expect(() => deque.removeFromBack()).toThrow(Error);
  });
});

describe("peekFront & peekBack", function () {
  it("returns the value at the front and back", function () {
    deque.addToBack(3);
    expect(deque.peekFront()).toBe(3);
    deque.addToBack(5);
    expect(deque.peekFront()).toBe(3);
    expect(deque.peekBack()).toBe(5);
  });
});

describe("isEmpty", function () {
  it("returns true for empty deques", function () {
    expect(deque.isEmpty()).toBe(true);
  });

  it("returns false for nonempty deques", function () {
    deque.addToBack(3);
    expect(deque.isEmpty()).toBe(false);
  });
});
