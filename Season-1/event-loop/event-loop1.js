const fs = require("fs");

const a = 10;

setImmediate(() => {
  console.log("set Immediate");
});

fs.readFile("sample-file.txt", "utf8", () => {
  console.log("File reading callback");
});

setTimeout(() => {
  console.log("Timer expired");
}, 0);

function printA(a) {
  console.log("A is", a);
}

printA(a);

console.log("Last line of the file");
