/**
 * calc(expr): evaluates a prefix (Polish) notation expression.
 * Supports +, -, *, / and numeric operands (floats allowed).
 */

function calc(expr) {
  if (typeof expr !== "string") throw new Error("Input must be a string");
  const tokens = expr.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) throw new Error("Empty expression");

  const ops = new Set(["+", "-", "*", "/"]);
  const stack = [];

  // Process tokens from right to left
  for (let i = tokens.length - 1; i >= 0; i--) {
    const tok = tokens[i];
    if (ops.has(tok)) {
      if (stack.length < 2)
        throw new Error("Invalid expression: not enough operands");
      const a = stack.pop();
      const b = stack.pop();
      let res;
      switch (tok) {
        case "+":
          res = a + b;
          break;
        case "-":
          res = a - b;
          break;
        case "*":
          res = a * b;
          break;
        case "/":
          res = a / b;
          break;
      }
      stack.push(res);
    } else {
      // try to parse number
      const num = Number(tok);
      if (Number.isNaN(num)) throw new Error(`Invalid token: ${tok}`);
      stack.push(num);
    }
  }

  if (stack.length !== 1)
    throw new Error("Invalid expression: leftover tokens");
  return stack[0];
}

module.exports = calc;
