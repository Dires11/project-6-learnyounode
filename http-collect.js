// http-collect.js
const http = require("http");

// Get the URL from the command line arguments
const url = process.argv[2];

// Make an HTTP GET request to the specified URL
http.get(url, (response) => {
  let rawData = "";

  // Set the encoding of the response to UTF-8 so we get strings instead of buffers.
  response.setEncoding("utf8");

  // Listen for 'data' events to collect the response data as it comes in.
  response.on("data", (chunk) => {
    rawData += chunk;
  });

  // Listen for the 'end' event to know when the entire response has been received.
  response.on("end", () => {
    // Log the length of the collected data and the data itself to the console.
    console.log(rawData.length);
    console.log(rawData);
  });

  // Listen for 'error' events to handle any errors that occur during the request.
  response.on("error", (err) => {
    console.error(err);
  });
});
