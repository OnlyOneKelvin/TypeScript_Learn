let message: string = "Femi";
console.log(message)

// Number(includes integers, floats, hex, binary)
let age: number = 25;
let price: number = 19.99

// Boolean
let isActive: boolean = true;
console.log(isActive);

// Underfined & Null
let undefinedVar: undefined = undefined;
console.log(undefinedVar);
let nullVar: null = null;

// The any Type (Avoid when Possible)

let dynamicValue: any = "I can be anything";
// console.log(dynamicValue);
dynamicValue = 42;
dynamicValue = true;
dynamicValue = [1, 2, 3];

// The unknown Type (safer than any)
let uncertain: unknown = "hello";
// ! If you uncomment this line, Typescript will block you. Even though you know it's a string, Typescript enforces stict discipline. It says: "i dont know if this variable has a .toUpperCase() methid. It could be a number or null"
//  uncertain = uncertain.toUpperCase();
if(typeof uncertain === "string"){
    console.log(uncertain.toUpperCase());  //Type narrowed
}

// Arrays -Collections of same type
// let numbers: number[] = [1, 2, 3, 5];

// * readonly arrays (immutable)
let numbers: readonly number[] = [1, 2, 3, 5];
//  numbers.push(90)  ERROR -Cannot modify
console.log(numbers)

// * Tuples : a Tuple is a special type of array that has a fixed number of elements where each element has a specific type.

let user: [string, number, boolean] = ["Femi", 29, true];
console.log(user)


// * Named tuples (TypeScript 4.0+)
let point: [a: number, b: number, c:string, d:number] = [10, 20, "Opebe", 90];
// console.log(point[0]);
const [, , print, another_print] = point;
console.log(print);

// Optional tuple elements 
let optionalTuple: [string, number?] = ["hello"];

// Rest elements in tuples
type StringNumberBooleans = [string, number, ...boolean[]];
let tuple: StringNumberBooleans = ["hello", 42, true, false, true];

// Practical tuple example: API response
type ApiResponse = [boolean, string, any?]; // [Success, message, data?]
let response : ApiResponse = [true, "Data fetched", {id: 1}];

// Type Aliases vs Interfaces

// * TYPE ALIAS - For creating custom types
// type UserID = String | number;
// type Status = "pending" | "approved" | "rejected";

// Combining types
// type BasicUser = {
//     id: UserID;
//     name: string;
//     email?: string;  // Optional property
// };

// const user1: BasicUser = {
//     id:101,
//     name: "Alice"
// };

// const user2: BasicUser = {
//     id:"EMP-99",
//     name: "Bob",
//     email: "bob@example.com"
// };
// console.log(user2);

// * Interface : An Interface in Typescript is a rulebook (or a contract) that defines the structure of an object. 

// it tells Typescript: "I expect an object to look exactly like this: it must have these properties, and they must be specific types."

// interface IUser{
//     id:UserID;
//     name: string;
//     email?: "string";
//     greet(): string;  
// };

// * Implimentation 
// const user: IUser = {
//     id: 9098,
//     name : "Sodeek",
//     greet() {
//         return Hello, my name is ${this.name};
//     }
// };
// console.log(user.greet());

// ** never the never type in Typescript represents a value that will exist or a state that will never be reached. 

// it is a tool to force you to write better code

// function throwError(message: string): never{
//     throw new Error(message);
// }

// Usage
// try{
//     throwError("Something went wrong");
// } catch (error) {
//     console.log("Caught the error! The program is still running");
// }
// console.log("I can still reach this line");

// ** Enum
// An `enum` (short for Enumeration) is a feature in Typescript that allows you to define a set of named constants. It makes your code more readable and less prone to errors by replacing "magic numbers" or hard-to-remember strings with friendly names.

enum OrderStatus{
    Pending,
    Procesing,
    Shipped,
    Delivered
}

// Usage
const currentStatus = OrderStatus.Procesing;
console.log(currentStatus);


// String enum
enum UserRole{
    Admin = "ADMIN",
    Editor = "EDITOR",
    Viewer = "VIEWER"
}

//Usage
// const myRole = UserRole.Admin;
const myRole = UserRole["Viewer"];
console.log(myRole);

// ** Type Annotations & Inference

// Type Annotations is when explicity tell TypeScript what type a variable or function should be. You do this by adding a colon : followed by the type.

/*
    let variableName: type = value;

*/
// function greet(name: string){
//     return "Hello " + name;
// }

// function add(a: number, b: number): number{
//     return a + b;
// }

//Type Inference (The "Automatic" Mode)
//Type Inference is when TypeScript figures out the type for you based on the value you assigned. You don't write any extra code.

let score = 100;
// TypeScript infers 'score' is a 'number'.

// score = "high";

//Array Methods TypeScript is very smart with arrays. It knows what is inside them.
// const fruits = ["Apples", "Banana", "Orange"];

// fruits.forEach(fruit) => {
    //Typescript knows 'fruit' is string automatically!
    //You get autocomplete for string methods like .toUpperCase()
//     console.log(fruits.toUpperCase());

// });

// ** Generics are one of the most powerful features in Typescript. They allow you to write reuseable code that works with many different types, while still keeping full type safety.

// ! The problem: Duplication or "Any"
// Imagine you want a function that returns the first of an array.

// function getFirstNumber(arr: number[]): number{
//     return arr[0];
// }
// function getFirstString(arr: string[]): string{
//     return arr[0];
// }
// ! This is bad You are duplicating logic

// Without generics - DUPLICATE CODE! 😫
function getString(item: string): string {
    return item;
}

function getNumber(item: number): number {
    return item;
}

function getBoolean(item: boolean): boolean {
    return item;
}

// Need a new type? Create another function!


//  *** The Solution With Generics

// Wtih generics - ONE FUNCTION FOR ALL.

function getItem<T>(item: T): T {
    return item;
}

//Usage
const str = getItem<string>("Hello"); // T = string
const num = getItem<number>(42); // T = number
const bool = getItem<boolean>(true); // T = boolean
const arr = getItem<number[]>([1, 2,3]); // T = number[]

// Function Type & Signatures

function add(x:number, y:number):number{
    return x + y;
}

console.log("Add:", add(6, 9));

// Function type expression
type MathOperation = (a:number, b:number) => number;
const subtract: MathOperation = (a, b) => a - b;

console.log("Subtract", subtract(10, 3));

// Added to make code valid.
interface User{
    name: string;
    age: number;
}

function createUser(name:string, age?:number): User{
    return {
        name,
        age:age || 18 // Default value handling
    }
}

console.log("Create User (NO, age): ", createUser("Amara"));

// Default parameters (better than optional)
function greet(name:string, greeting:string = "hello"): string{
    return `${greeting}, ${name}!`;
}

console.log("Greet (Default):", greet("Ibraheem"));

// Rest parameters
function sum(...numbers: number[]): number{
    return numbers.reduce((total, n) => total + n, 0)
}

console.log("Sum ", sum(1, 2, 3, 4, 5));