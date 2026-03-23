const express = require("express");
const app = express();

app.get("", (req, resp) => {
  resp.send("<h1>Basic node js example</h1>");
});

// const express = require("express");
// const → used to create a variable
// express → variable name
// require("express") → imports Express library
// 👉 means: load express module into this file

// const app = express();
// app → variable to store server
// express() → creates an Express application
// 👉 means: create server object

// app.get("", (req, resp) => {
// ************SYNTAX************************
// app.METHOD(PATH, HANDLER)
// METHOD → get, post, put, delete
// PATH → URL ("/", "/about")
// HANDLER → function (req, res)
// app.get() → handle GET request
// "" → route (URL path), here it means homepage /
// (req, resp) → request and response objects
// 👉 means: when user opens this route, run this function

// resp.send("<h1>Basic node js example</h1>");
// resp.send() → send response to browser
// "<h1>... </h1>" → HTML content
// 👉 means: show this text on browser

// });
// closes function

// app.listen(3200);
// listen → start server
// 3200 → port number
// 👉 means: server runs on http://localhost:3200

app.get("/about", (req, resp) => {
  resp.send("<h1>this is about page</h1>");
});

app.get("/contact", (req, resp) => {
  resp.send("<h1>this is contact page</h1>");
});

app.listen(3200);

// NOTE**************************************
// everytime we have to reestart the server to run the file so to solve this problem
// we need to install nodemon -> npm i nodemon

