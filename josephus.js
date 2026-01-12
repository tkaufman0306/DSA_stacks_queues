const Queue = require("./queue");

/**
 * findSurvivor(n, k): returns the surviving person's number (1-based)
 * by simulating the Josephus elimination using a Queue.
 */
function findSurvivor(n, k) {
  if (typeof n !== "number" || typeof k !== "number")
    throw new Error("n and k must be numbers");
  if (!Number.isInteger(n) || !Number.isInteger(k))
    throw new Error("n and k must be integers");
  if (n < 1) throw new Error("n must be >= 1");
  if (k < 1) throw new Error("k must be >= 1");

  const q = new Queue();
  for (let i = 1; i <= n; i++) q.enqueue(i);

  while (q.size > 1) {
    // rotate k-1 times
    for (let i = 0; i < k - 1; i++) {
      const val = q.dequeue();
      q.enqueue(val);
    }
    // remove the k-th
    q.dequeue();
  }

  return q.dequeue();
}

module.exports = findSurvivor;
