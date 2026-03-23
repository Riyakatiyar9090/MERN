import express from "express";
import { home } from "./home.js";
import login from "./login.js";
import submit from "./submit.js";
const app = express();

app.get("/", (req, resp) => {
  resp.send(home());
});

app.get("/login", (req, resp) => {
  // resp.send("<h1>home page</h1>") this quotes means writing in a single line only
  resp.send(login());
});
app.post("/submit", (req, resp) => {
  // if you write above post as method then u must write same method as above
  resp.send(submit());
});

// Why same method is required:
// method="post" → form sends POST request
// So server must handle POST

app.listen(3200);
