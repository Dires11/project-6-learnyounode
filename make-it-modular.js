const mymodule = require("./mymodule");

// Get the directory and extension from the command line arguments.
const dir = process.argv[2];
const ext = process.argv[3];

// Call the exported function from mymodule.
mymodule(dir, ext, function (err, files) {
  if (err) {
    return console.error("There was an error:", err.message);
  }

  // Print the filtered list of files to the console.
  files.forEach(function (file) {
    console.log(file);
  });
});
