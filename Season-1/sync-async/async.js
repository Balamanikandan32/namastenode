const https = require("node:https");
const fs = require("fs");

console.log("Hello world");

var a = 2067,
  b = 4875;

// readFileSync is the synchronous function
fs.readFileSync("./file.txt", "utf8");
console.log(
  "This line is executed only after the file has been completely read.",
);

https.get("https://jsonplaceholder.typicode.com/posts/1", (res) => {
  console.log("API Call is completed with status code", res.statusCode);
  res.resume();
});

// readFile is the asynchronous function
fs.readFile("file.txt", "utf8", (err, data) => {
  console.log("File content is read and content is -", data);
});

setTimeout(() => {
  console.log(
    "SetTimeout callback excuted with timeout given in 2nd argument as 5000",
  );
}, 5000);

function multiply(val1, val2) {
  const result = val1 * val2;
  return result;
}

const result = multiply(a, b);
console.log(`Multiplication of ${a}, ${b} is`, result);
