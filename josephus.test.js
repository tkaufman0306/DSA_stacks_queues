const findSurvivor = require("./josephus");

describe("findSurvivor (Josephus)", function () {
  it("example from prompt: n=10 k=3 => 4", function () {
    expect(findSurvivor(10, 3)).toBe(4);
  });

  it("handles n=1 and various k", function () {
    expect(findSurvivor(1, 1)).toBe(1);
    expect(findSurvivor(1, 10)).toBe(1);
  });

  it("k = 1 should return n (last person)", function () {
    expect(findSurvivor(5, 1)).toBe(5);
    expect(findSurvivor(7, 1)).toBe(7);
  });

  it("works when k > n", function () {
    expect(findSurvivor(7, 19)).toBe(7); // corrected expected value
  });

  it("throws for invalid input", function () {
    expect(() => findSurvivor(0, 3)).toThrow(Error);
    expect(() => findSurvivor(-1, 3)).toThrow(Error);
    expect(() => findSurvivor(5, 0)).toThrow(Error);
    expect(() => findSurvivor(5.5, 3)).toThrow(Error);
    expect(() => findSurvivor(5, "3")).toThrow(Error);
  });
});
