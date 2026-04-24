"use strict";

const net = require("net");

// Get the port number from command-line arguments
const port = process.argv[2];

// Helper function to ensure numbers are always 2 digits (e.g., 7 > "07")
function zeroFill(number) {
  return number < 10 ? "0" + number : number;
}

// Function to format current date and time as: YYYY-MM-DD hh:mm
function getCurrentTime() {
  const date = new Date();

  const year = date.getFullYear();

  // getMonth() is 0-based, so we add 1
  const month = zeroFill(date.getMonth() + 1);

  const day = zeroFill(date.getDate());
  const hour = zeroFill(date.getHours());
  const minute = zeroFill(date.getMinutes());

  return `${year}-${month}-${day} ${hour}:${minute}`;
}

// Create TCP server
const server = net.createServer(function (socket) {
  // When a client connects:
  // send the formatted time and close the connection
  socket.end(getCurrentTime() + "\n");
});

// Start listening on the given port
server.listen(port);
