/**
 * BrowserHistory: implements back/forward navigation using two stacks.
 * Uses the existing Stack class (LIFO) for both back and forward stacks.
 */

const Stack = require("./stack");

class BrowserHistory {
  constructor() {
    this.backStack = new Stack();
    this.forwardStack = new Stack();
    this.current = null;
  }

  /** visit(url): navigate to a new url, push current onto back stack and clear forward stack */
  visit(url) {
    if (this.current !== null) this.backStack.push(this.current);
    this.current = url;
    // clear forward stack
    while (!this.forwardStack.isEmpty()) this.forwardStack.pop();
  }

  /** back(): go back one page; returns the new current page or null if none */
  back() {
    if (this.backStack.isEmpty()) return null;
    this.forwardStack.push(this.current);
    this.current = this.backStack.pop();
    return this.current;
  }

  /** forward(): go forward one page; returns the new current page or null if none */
  forward() {
    if (this.forwardStack.isEmpty()) return null;
    this.backStack.push(this.current);
    this.current = this.forwardStack.pop();
    return this.current;
  }

  /** currentPage(): returns the current page (or null if none) */
  currentPage() {
    return this.current;
  }
}

module.exports = BrowserHistory;
