// const express = require("express");
// const app = express();
// app.listen(3400);
// express is basically a function so without braces it will not be called

// another way to use express
// const express = require("express")();
// express.listen(3000, () => {
//   console.log("Server running on port 3000");
// });

// const express = require("express"); // old method
import express from "express"; // current method
import home, { contact } from "./pages/home.js"; // export function example
import about from "./pages/about.js"; //export default example
// Reason (very simple):
// Old Node.js → used CommonJS (require)
// JavaScript (browser) → uses ES Modules (import)
// Node added ESM later, but kept CommonJS for backward compatibility and
// Node does NOT treat .js files as ESM automatically (by default)
// When import is supported:
// add "type": "module" in package.json
// {
//   "type": "module"
// }

const app = express();
// app.get("", (req, resp) => {
//   resp.send("<h1> Home Page<h1>");
// });
app.get("", (req, resp) => {
  resp.send(home());
});

// app.get("/about", (req, resp) => {
//   resp.send("<h1> About Page<h1>");
// });
app.get("/about", (req, resp) => {
  //   resp.send("<h1> About Page 2<h1>");
  resp.send(about());
});
app.get("/contact", (req, resp) => {
  resp.send(contact());
  resp.send(about());
});

// NOTE*************************
// if express.js get two request with same routng then it will accept first one not the second one .it will ignore second one
app.listen(3400);
