const fs = require("fs");
const a = 1000;

setImmediate(() => {
  console.log("set Immediate");
});

Promise.resolve(20).then(() => {
  console.log("Promise");
});

fs.readFile("sample-file.txt", "utf8", () => {
  console.log("File reading callback");
});

setTimeout(() => {
  console.log("Timer expired");
}, 0);

process.nextTick(() => {
  console.log("Process nextTick");
});

function printA(a) {
  console.log("A is", a);
}

printA(a);

console.log("Last line of the file");
