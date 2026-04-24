const fs = require("fs");

// Read the directory specified in the command line and filter by extension.
fs.readdir(process.argv[2], (err, list) => {
  if (err) {
    console.error(err);
    return;
  }
  // Filter the list of files to include only those that end with the specified extension and print them to the console.
  list.forEach((file) => {
    // Check if the file ends with the specified extension (preceded by a dot) and print it if it does.
    if (file.endsWith("." + process.argv[3])) {
      console.log(file);
    }
  });
});
