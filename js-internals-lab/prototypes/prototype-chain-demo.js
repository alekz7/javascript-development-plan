// Constructor Function for a 'Dog'
// By convention, constructors start with a capital letter.
function Dog(name) {
  // 'this' refers to the new object being created.
  // We are setting a property directly on the instance itself.
  this.name = name;
  console.log(`Dog instance '${name}' created.`);
}

// ===================================================================================
// CONCEPT: Adding to the Prototype
// ===================================================================================
// We add methods to the constructor's 'prototype' object.
// This is more memory-efficient than defining the function inside the constructor,
// because all Dog instances will share this single 'bark' function. If it were
// defined in the constructor, each instance would have its own separate copy.
Dog.prototype.bark = function () {
  console.log(`${this.name} says: Woof!`);
};

// ===================================================================================
// CONCEPT: The 'new' Operator
// ===================================================================================
// When 'new' is used:
// 1. A new empty object {} is created.
// 2. The new object's internal [[Prototype]] is set to Dog.prototype.
// 3. The Dog function is called with 'this' set to the new object.
// 4. The new object is returned (unless the constructor returns its own object).
const myDog = new Dog("Buddy");

// Calling the 'bark' method.
// JavaScript doesn't find .bark() on the 'myDog' object itself...
// ...so it looks up the prototype chain to myDog.__proto__ (which is Dog.prototype)
// and finds it there.
myDog.bark(); // Logs: Buddy says: Woof!

// ===================================================================================
// CONCEPT: Inspecting the Prototype Chain
// ===================================================================================
console.log("--- Inspecting the Prototype Chain ---");

// Get the prototype of our instance. This will be Dog.prototype.
const dogPrototype = Object.getPrototypeOf(myDog);
console.log(
  "1. myDog's prototype is Dog.prototype:",
  dogPrototype === Dog.prototype,
); // true

// Check if myDog has 'bark' as its own property (it doesn't).
console.log("myDog.hasOwnProperty('bark'):", myDog.hasOwnProperty("bark")); // false

// Check if the prototype has 'bark' as its own property (it does).
console.log(
  "dogPrototype.hasOwnProperty('bark'):",
  dogPrototype.hasOwnProperty("bark"),
); // true

// Get the prototype of Dog.prototype. This will be the base Object.prototype.
const objectPrototype = Object.getPrototypeOf(dogPrototype);
console.log(
  "2. Dog.prototype's prototype is Object.prototype:",
  objectPrototype === Object.prototype,
); // true

// All objects inherit from Object.prototype, which has methods like toString.
console.log("myDog can access toString():", myDog.toString()); // [object Object]

// Get the prototype of Object.prototype. This is the end of the chain.
const endOfChain = Object.getPrototypeOf(objectPrototype);
console.log("3. Object.prototype's prototype is:", endOfChain); // null
