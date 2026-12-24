// Day 1 — JavaScript fundamentals
// Topic: const and object mutation
//
// First predict the output, then run this file.
// Explain why changing a property is allowed even though user is const.

const user = {
    name: "Alex",
    age: 25
};

user.age = 26;
console.log(user.age);

// Uncomment this line and predict what happens:
// user = { name: "Sam", age: 30 };

// Practice:
// 1. Add a city property to user.
// 2. Change the name property.
// 3. Try reassigning user to a completely new object.
