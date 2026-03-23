export default function home() {
  return "<h1>Home Page with ES</h1>";
}
// EXPLANATION*************************
// export → makes this function available outside this file
// default → this is the main (default) export of this file
// function home() → declares a function named home

// Difference: export vs export default
// 1. export default
// Only one default export per file
// Import without {}
// export default function home(){}

// import home from "./file.js";

// 2. export (named export)
// Can have multiple exports
// Import with {}
// export function home(){}
// export function about(){}

// import { home, about } from "./file.js";

export function contact() {
  return "<h1>contact Page with ES</h1>";
}
