"use strict";

const http = require("http");
const fs = require("fs");

// First argument → port
const port = process.argv[2];

// Second argument → file path to serve
const filePath = process.argv[3];

// Create HTTP server
const server = http.createServer(function (req, res) {
  // Create a readable stream from the file
  const fileStream = fs.createReadStream(filePath);

  // If there's an error reading the file
  fileStream.on("error", function (err) {
    res.statusCode = 500;
    res.end("Server Error: " + err.message);
  });

  // Pipe the file stream directly to the HTTP response
  // This streams the file efficiently without loading it fully into memory
  fileStream.pipe(res);
});

// Start listening on the given port
server.listen(port);
