const fs = require("fs");

// Read the file specified in the command line argument, convert it to a string, split it by newlines, and count the number of lines (subtracting 1 because the last line may not end with a newline character).
const newLines = fs.readFile(process.argv[2], (err, data) => {
  if (err) {
    console.error(err);
    return;
  }
  const lines = data.toString().split("\n").length - 1;
  console.log(lines);
});
