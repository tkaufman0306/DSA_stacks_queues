const calc = require("./calc");

describe("calc (Polish notation)", function () {
  it("basic operations", function () {
    expect(calc("+ 1 2")).toBe(3);
    expect(calc("* 2 + 1 2")).toBe(6);
    expect(calc("+ 9 * 2 3")).toBe(15);
  });

  it("non-commutative operators", function () {
    expect(calc("- 1 2")).toBe(-1);
    expect(calc("- 9 * 2 3")).toBe(3);
    expect(calc("/ 6 - 4 2")).toBe(3);
  });

  it("supports floats and negative numbers", function () {
    expect(calc("+ -1 2")).toBe(1);
    expect(calc("/ 7 2")).toBe(3.5);
  });

  it("throws on invalid input", function () {
    expect(() => calc(123)).toThrow(Error);
    expect(() => calc("")).toThrow(Error);
    expect(() => calc("+ 1")).toThrow(Error); // not enough operands
    expect(() => calc("+ a b")).toThrow(Error); // invalid tokens
  });
});
