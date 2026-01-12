/**
 * reverseString(str): reverses a string one character at a time without
 * using arrays or built-in reversal helpers.
 * Uses the existing Stack implementation to handle characters.
 */

const Stack = require("./stack");

function reverseString(str) {
  if (typeof str !== "string") throw new Error("Input must be a string");

  const stack = new Stack();
  for (let i = 0; i < str.length; i++) {
    stack.push(str.charAt(i));
  }

  let result = "";
  while (!stack.isEmpty()) {
    result += stack.pop();
  }

  return result;
}

module.exports = reverseString;
