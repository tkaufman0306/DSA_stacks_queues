/** Node: node for a deque (doubly-linked). */

class Node {
  constructor(val) {
    this.val = val;
    this.next = null;
    this.prev = null;
  }
}

/** Deque: doubly-linked list allowing add/remove at both ends. */

class Deque {
  constructor() {
    this.front = null;
    this.back = null;
    this.size = 0;
  }

  /** addToFront(val): add new value to front of deque. Returns undefined. */
  addToFront(val) {
    const node = new Node(val);
    if (!this.front) {
      this.front = node;
      this.back = node;
    } else {
      node.next = this.front;
      this.front.prev = node;
      this.front = node;
    }
    this.size += 1;
  }

  /** addToBack(val): add new value to back of deque. Returns undefined. */
  addToBack(val) {
    const node = new Node(val);
    if (!this.back) {
      this.front = node;
      this.back = node;
    } else {
      node.prev = this.back;
      this.back.next = node;
      this.back = node;
    }
    this.size += 1;
  }

  /** removeFromFront(): remove the node from the front and return its value. */
  removeFromFront() {
    if (!this.front) throw new Error("Deque is empty");
    const removed = this.front;
    if (this.front === this.back) {
      this.front = null;
      this.back = null;
    } else {
      this.front = this.front.next;
      this.front.prev = null;
    }
    this.size -= 1;
    return removed.val;
  }

  /** removeFromBack(): remove the node from the back and return its value. */
  removeFromBack() {
    if (!this.back) throw new Error("Deque is empty");
    const removed = this.back;
    if (this.front === this.back) {
      this.front = null;
      this.back = null;
    } else {
      this.back = this.back.prev;
      this.back.next = null;
    }
    this.size -= 1;
    return removed.val;
  }

  /** peekFront(): return the value at the front. */
  peekFront() {
    return this.front ? this.front.val : undefined;
  }

  /** peekBack(): return the value at the back. */
  peekBack() {
    return this.back ? this.back.val : undefined;
  }

  /** isEmpty(): return true if the deque is empty, otherwise false */
  isEmpty() {
    return this.size === 0;
  }
}

module.exports = Deque;



// initialize:
//   backStack = empty stack
//   forwardStack = empty stack
//   current = null

// visit(url):
//   if current is not null:
//     backStack.push(current)
//   current = url
//   forwardStack.clear()      // new navigation invalidates forward history

// back():
//   if backStack.isEmpty():
//     return null             // or no-op / throw depending on desired behavior
//   forwardStack.push(current)
//   current = backStack.pop()
//   return current

// forward():
//   if forwardStack.isEmpty():
//     return null
//   backStack.push(current)
//   current = forwardStack.pop()
//   return current

// currentPage():
//   return current