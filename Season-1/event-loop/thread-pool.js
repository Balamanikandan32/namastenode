const crypto = require("node:crypto");

// Set UV_THREADPOOL_SIZE through the environment before starting Node.js,

crypto.pbkdf2("hello", "salt", 5000000, 50, "sha512", (err, key) => {
  console.log("1 - cryptoPbkdf2 done");
});

crypto.pbkdf2("hello", "salt", 5000000, 50, "sha512", (err, key) => {
  console.log("2 - cryptoPbkdf2 done");
});

crypto.pbkdf2("hello", "salt", 5000000, 50, "sha512", (err, key) => {
  console.log("3 - cryptoPbkdf2 done");
});

crypto.pbkdf2("hello", "salt", 5000000, 50, "sha512", (err, key) => {
  console.log("4 - cryptoPbkdf2 done");
});

crypto.pbkdf2("hello", "salt", 5000000, 50, "sha512", (err, key) => {
  console.log("5 - cryptoPbkdf2 done");
});
