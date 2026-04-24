"use strict";

const http = require("http");

// Docs: https://github.com/brycebaril/through2-map
const map = require("through2-map");

// Get port from command-line arguments
const port = process.argv[2];

// Create HTTP server
const server = http.createServer(function (req, res) {
  // Only handle POST requests
  if (req.method !== "POST") {
    return res.end("Send a POST request\n");
  }

  // Pipe request → transform → response
  req
    .pipe(
      map(function (chunk) {
        // Convert incoming data chunk to uppercase
        return chunk.toString().toUpperCase();
      }),
    )
    .pipe(res);
});

// Start listening
server.listen(port);
