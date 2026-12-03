console.log("Hello world");

var a = 2345,
  b = 4576;

let c = 30;
let d = 50;

function multiply(val1, val2) {
  const result = val1 * val2;
  return result;
}

function addition(val1, val2) {
  return val1 + val2;
}

const multiplyResult = multiply(a, b);
const additionResult = addition(c, d);

console.log(`Multiplication of ${a}, ${b} is`, multiplyResult);
console.log(`Addition of ${c}, ${d} is`, additionResult);
