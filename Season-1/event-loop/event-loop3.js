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
  setTimeout(() => {
    console.log("2nd timer");
  }, 0);

  process.nextTick(() => {
    console.log("2nd nextTick");
  });

  setImmediate(() => {
    console.log("2nd set Immediate");
  });

  console.log("File Reading CB");
});

process.nextTick(() => {
  console.log("Process nextTick");
});

console.log("Last line of the file");
