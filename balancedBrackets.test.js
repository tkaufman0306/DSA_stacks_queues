const balancedBrackets = require("./balancedBrackets");

describe("balancedBrackets", function () {
  it("returns true for strings with no brackets", function () {
    expect(balancedBrackets("hello")).toBe(true);
  });

  it("valid examples are balanced", function () {
    expect(balancedBrackets("(hi) [there]")).toBe(true);
    expect(balancedBrackets("(hi [there])")).toBe(true);
    expect(balancedBrackets("(((hi)))")).toBe(true);
  });

  it("invalid examples are imbalanced", function () {
    expect(balancedBrackets("(hello")).toBe(false);
    expect(balancedBrackets("(nope]")).toBe(false);
    expect(balancedBrackets("((ok) [nope)]")).toBe(false);
  });

  it("handles additional edge cases", function () {
    expect(balancedBrackets("")).toBe(true);
    expect(balancedBrackets("(")).toBe(false);
    expect(balancedBrackets(")")).toBe(false);
    expect(balancedBrackets("([)]")).toBe(false);
    expect(balancedBrackets("a(b[c]{d}e)f")).toBe(true);
  });

  it("throws for non-string input", function () {
    expect(() => balancedBrackets(123)).toThrow(Error);
  });
});
