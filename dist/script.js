"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let message = "90";
console.log(message);
// Number (includes integers, floats, hex, binary)
let age = 25;
let price = 19.99;
// Boolean 
let isActive = true;
//Undefined & null
let undefinedVar = undefined;
console.log(undefinedVar);
let nullVar = null;
//The 'any' type (Avoid when possible)
let dynamicValue = "I can be anything";
dynamicValue = dynamicValue.toUpperCase();
console.log(dynamicValue);
dynamicValue = 42;
dynamicValue = true;
dynamicValue = [1, 2, 3];
// The 'unknown' type (safer than any)
let uncertain = "Hello";
// ! If you uncomment this line, TypeScript will block you. Even though you know it's a string, TypeScript enforces strict discipline. It says: "I don't know if this variable has a .UpperCase() method. It could be a number or null"
// uncertain = uncertain.toUpperCase();
if (typeof uncertain === "string") {
    console.log(uncertain.toUpperCase()); // Type narrowed
}
