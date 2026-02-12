let fib = [1, 2];
const value = 4000000;

while (fib[fib.length - 1] < value)
  fib.push(fib[fib.length - 1] + fib[fib.length - 2]);

const evenValues = fib.filter((item) => item % 2 === 0);
const sum = evenValues.reduce((acc, curr) => acc + curr, 0);
console.log(sum);
