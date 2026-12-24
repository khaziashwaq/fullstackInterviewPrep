// Day 1 — JavaScript fundamentals
// Topic: var is not block-scoped
//
// Task:
// 1. Predict both outputs before running this file.
// 2. Run it with Node.js.
// 3. Explain why the value assigned inside the if block is visible after it.

var x = 10;

if (true) {
    var x = 20;
    console.log(x);
}

console.log(x);

// Follow-up: create 03-let-block-scope.js and replace both var declarations
// with let. Predict the output before running it.
