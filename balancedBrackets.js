const Stack = require("./stack");

function balancedBrackets(str) {
  if (typeof str !== "string") throw new Error("Input must be a string");

  const stack = new Stack();
  const opens = { "(": true, "[": true, "{": true };
  const matches = { ")": "(", "]": "[", "}": "{" };

  for (let i = 0; i < str.length; i++) {
    const ch = str.charAt(i);
    if (opens[ch]) {
      stack.push(ch);
    } else if (matches[ch]) {
      if (stack.isEmpty()) return false;
      const top = stack.pop();
      if (top !== matches[ch]) return false;
    }
  }

  return stack.isEmpty();
}

module.exports = balancedBrackets;
