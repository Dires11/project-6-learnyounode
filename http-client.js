const http = require("http");

const url = process.argv[2];

http.get(url, function (response) {
  // Convert Buffer → String automatically
  response.setEncoding("utf8");

  // Every chunk of data
  response.on("data", function (data) {
    console.log(data);
  });

  // Handle errors
  response.on("error", function (err) {
    console.error("Error:", err.message);
  });
});
