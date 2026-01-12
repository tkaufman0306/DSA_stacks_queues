const reverseString = require("./reverseString");

describe("reverseString", function () {
  it("reverses an empty string", function () {
    expect(reverseString("")).toBe("");
  });

  it("reverses a single character", function () {
    expect(reverseString("a")).toBe("a");
  });

  it("reverses a normal string", function () {
    expect(reverseString("hello")).toBe("olleh");
  });

  it("preserves punctuation and spacing", function () {
    expect(reverseString("Hello, World!")).toBe("!dlroW ,olleH");
  });

  it("throws for non-string input", function () {
    expect(() => reverseString(123)).toThrow(Error);
  });
});
