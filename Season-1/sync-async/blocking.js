const crypto = require("node:crypto");

console.log("Hello world");

var a = 2067,
  b = 4875;

// pbkdf2 -- Password Base key Derivation Function 2

// Synchronous Function - Will Block the main thread - Don't use it
crypto.pbkdf2Sync("hello", "salt", 5000000, 50, "sha512");
console.log("First key is generated");

// Asynchronous Function
crypto.pbkdf2("hello", "salt", 500000, 50, "sha512", (err, key) => {
  console.log("Second key is generated");
});

function multiply(val1, val2) {
  const result = val1 * val2;
  return result;
}

const result = multiply(a, b);
console.log(`Multiplication of ${a}, ${b} is`, result);
