const fs = require("fs");
const path = require("path");

// Export a function that takes a directory, an extension, and a callback.
module.exports = function (dir, ext, callback) {
  // Read the directory and filter the files by the specified extension.
  fs.readdir(dir, function (err, files) {
    if (err) {
      return callback(err);
    }
    // Filter the list of files to include only those that end with the specified extension.
    const filteredFiles = files.filter(function (file) {
      return path.extname(file) === "." + ext;
    });

    callback(null, filteredFiles);
  });
};
