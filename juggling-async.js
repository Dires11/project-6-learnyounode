const http = require("http");

// Get the 3 URLs from command line arguments
const urls = [process.argv[2], process.argv[3], process.argv[4]];

// This array will store the results in the correct order
const results = [];

// Counter to track how many requests have completed
let completed = 0;

// Function to perform HTTP GET request for a specific URL index
function getData(index) {
  http
    .get(urls[index], function (response) {
      // Convert incoming data from Buffer to string
      response.setEncoding("utf8");

      let data = "";

      // Collect data chunks as they arrive
      response.on("data", function (chunk) {
        data += chunk;
      });

      // When the entire response is received
      response.on("end", function () {
        // Store result in the correct position
        results[index] = data;

        // Increment completed requests counter
        completed++;

        // If all 3 requests are done, print results in order
        if (completed === 3) {
          results.forEach(function (result) {
            console.log(result);
          });
        }
      });

      // Handle errors from the response stream
      response.on("error", function (err) {
        console.error("Response error:", err.message);
      });
    })
    // Handle request-level errors
    .on("error", function (err) {
      console.error("Request error:", err.message);
    });
}

// Start all 3 requests in parallel
for (let i = 0; i < 3; i++) {
  getData(i);
}
