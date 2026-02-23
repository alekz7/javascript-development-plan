# Prototypes & The Prototype Chain

## What is a Prototype?

In JavaScript, most things are objects. Objects have a special internal property called `[[Prototype]]` (which can be accessed via `__proto__` or `Object.getPrototypeOf()`), which is a reference to another object or `null`.

When you try to access a property on an object, JavaScript first checks if the property exists on the object itself. If not, it looks at the object's prototype. If it's still not found, it looks at the prototype's prototype, and so on. This series of linked prototypes is known as the **prototype chain**. The chain ends when it reaches a prototype that is `null`.

This is JavaScript's mechanism for inheritance. Instead of classes inheriting from other classes, objects inherit directly from other objects.

## The `new` Operator

The `new` operator automates the process of creating a new object that inherits from a constructor function's prototype. When you use `new MyConstructor()`:

1.  A new, empty object is created `{}`.
2.  This new object's `[[Prototype]]` is linked to `MyConstructor.prototype`.
3.  The `MyConstructor` function is called with `this` bound to the new object.
4.  If the constructor doesn't explicitly return an object, the new object created in step 1 is returned.

---

### `prototype-chain-demo.js` Findings

The `prototype-chain-demo.js` file demonstrates this inheritance model:

1.  A constructor function `Dog` is defined. By default, JavaScript creates `Dog.prototype`, an object that contains a `constructor` property pointing back to `Dog`.
2.  We add a method, `bark()`, to `Dog.prototype`. This means any object that inherits from `Dog.prototype` will have access to this method.
3.  We create an instance `myDog` using the `new` keyword. `myDog` is an object, and its `[[Prototype]]` is now `Dog.prototype`.
4.  When we call `myDog.bark()`, JavaScript looks for `bark` on `myDog` itself. It doesn't find it.
5.  It follows the prototype chain to `myDog.[[Prototype]]` (which is `Dog.prototype`) and finds the `bark` method there. It executes it.
6.  `Dog.prototype` is just a plain object, so its prototype is `Object.prototype`. This is the base for all objects and contains methods like `toString()`, `hasOwnProperty()`, etc.
7.  The prototype of `Object.prototype` is `null`, which is the end of the chain.

The log outputs in the script visually trace this chain from the instance (`myDog`), to the `Dog` prototype, to the base `Object` prototype, and finally to `null`.
