const fs = require("fs");

setImmediate(() => {
  console.log("set Immediate");
});

setTimeout(() => {
  console.log("Timer expired");
}, 0);

Promise.resolve(20).then(() => {
  console.log("Promise");
});

fs.readFile("sample-file.txt", "utf8", () => {
  console.log("File Reading CB");
});

process.nextTick(() => {
  process.nextTick(() => {
    console.log("Inner nextTick");
  });
  console.log("nextTick");
});

console.log("Last line of the file");
