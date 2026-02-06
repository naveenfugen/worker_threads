// CPU ONLY — no DB, no HTTP, no Firebase

function longRunningCalculation(seconds) {
  const end = Date.now() + seconds * 1000;
  let counter = 0;

  while (Date.now() < end) {
    counter += Math.sqrt(Math.random() * 1000);
  }

  return counter;
}

function fibonacci(n) {
  if (n <= 1) return n;
  let a = 0, b = 1;
  for (let i = 2; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}

module.exports = {
  longRunningCalculation,
  fibonacci
};
