const input = require ('readline-sync');
let key = input.question("enter the key you want");
let value = input.question("Enter the value you want");
localStorage.setItem(key,value)
console.log(`the value at ${key} is ${localStorage.getItem(key)}`)


















