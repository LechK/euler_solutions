const limit = 1000;
const numbers = [];
for (let i = 1; i < limit; i++) if (i % 3 === 0 || i % 5 === 0) numbers.push(i);
const sum = numbers.reduce((acc, curr) => acc + curr, 0);
console.log(sum);
