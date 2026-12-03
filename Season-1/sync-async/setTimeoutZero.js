console.log("Hello world");

var a = 2067,
  b = 4875;

setTimeout(() => {
  console.log("Set Timeout call function of time of 0s in 2nd argument");
}, 0);

setTimeout(() => {
  console.log("Set Timeout call function of time of 5s in 2nd argument");
}, 5000);

function multiply(val1, val2) {
  const result = val1 * val2;
  return result;
}

const result = multiply(a, b);
console.log(`Multiplication of ${a}, ${b} is`, result);
