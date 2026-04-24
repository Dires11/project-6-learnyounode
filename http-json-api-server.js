// http-json-api-server.js
const http = require("http");

// Get the port number from command-line arguments
const port = process.argv[2];

// Helper function to extract hour, minute, second from a Date object
function parseTime(time) {
  return {
    hour: time.getHours(),
    minute: time.getMinutes(),
    second: time.getSeconds(),
  };
}

// Helper function to return UNIX time in milliseconds
function unixTime(time) {
  return {
    unixtime: time.getTime(),
  };
}

// Create the HTTP server
const server = http.createServer((req, res) => {
  // Parse the request URL (need base URL for Node to parse properly)
  const url = new URL(req.url, `http://${req.headers.host}`);

  // Get the 'iso' query parameter from the URL
  const iso = url.searchParams.get("iso");

  // Convert ISO string into a Date object
  const time = new Date(iso);

  let result;

  // Route handling based on the request path
  if (url.pathname === "/api/parsetime") {
    // Return hour, minute, second
    result = parseTime(time);
  } else if (url.pathname === "/api/unixtime") {
    // Return UNIX timestamp in milliseconds
    result = unixTime(time);
  } else {
    // If path is not recognized, return 404
    res.writeHead(404);
    res.end();
    return;
  }

  // Set response header to JSON format
  res.writeHead(200, { "Content-Type": "application/json" });

  // Send JSON response (convert object to string)
  res.end(JSON.stringify(result));
});

// Start the server and listen on the given port
server.listen(port);
