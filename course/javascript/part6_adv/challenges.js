// ****** Asynchronous JavaScript with Event loop. ******

// Task 1: Simulating Asynchronous Behavior

// Create a function simulateAsyncTask() that logs “Task started”, then after 2 seconds logs “Task finished”.

// Use setTimeout to simulate this behaviour.

function simualateAsyncTask(){
  return new Promise((resolve, reject)=>{
    setTimeout(()=>{resolve("Done!")}, 2000);

  })
}

async function asyncTask(){
  console.log("Task started");
  const task = await simualateAsyncTask();
  console.log("Task finished");
}

asyncTask();

// Task 2: Simulate Multiple Async Tasks with Different Delays

// Create a function simulateMultipleTasks() that starts three asynchronous tasks with different delays (1 second, 2 seconds, and 3 seconds).

// Each task should log "Task [n] finished" where [n] is the task number. Ensure the tasks run asynchronously.


function simulateMultipleTasks(taskNumber, delay) {
  return new Promise(resolve =>{
    setTimeout(()=>{
      console.log(`Task ${taskNumber} finished`);
    resolve();// resolve is must here, else it just gets stuck
    }, delay)
  })
}

async function multipleTasks(){
  const task1 = await simulateMultipleTasks(1, 1000);
  const task2 = await simulateMultipleTasks(2, 2000);
  const task3 = await simulateMultipleTasks(3, 3000);
}

// or can create an array of tasks and pass using Promise.all()

multipleTasks();
// Task 3: Async Task with Callback Function

// Create a function fetchDataWithCallback(callback) that simulates fetching data asynchronously using setTimeout (after 2 seconds).

// Once the data is “fetched”, it should invoke the provided callback function with "Fetched data" as an argument.

function fetchDataWithCallback(callback) {
  console.log("Fetching data...");

  setTimeout(() => {
    const data = "Fetched data";
    callback(data); // invoke the callback with the result
  }, 2000);
}

// Example usage
fetchDataWithCallback(function(result) {
  console.log("Callback received:", result);
});

// this callback style is old and before Promises and async-await came




// ***** Closures in JS ***** //

// Task 1: Creating a Counter Using Closures

// Create a function createCounter() that returns a function which increments and returns a counter value each time it is called.

function createCounter(){
  let counter = 1;
  return function(){
    counter++;
    return counter;
  }
}

const res = createCounter();
console.log(res());
console.log(res());

// Task 2: Rate Limiter Function

// Create a function rateLimiter(fn, limit) that returns a new function. The returned function allows calling fn only once within a limit time in milliseconds. If it is called again before the limit is reached, it should return "Rate limit exceeded".

function rateLimiter(fn, limit){
  let lastCall = 0; //timestamp of last call
  return function(name){
    const now = Date.now();

    if(now-lastCall < limit)
    {
      return "Rate limit exceeded";
    }
    lastCall = now;
    return fn(name);
  }
}

function sayHello(name){
  return `Hello ${name}`;
}

const limitedHello = rateLimiter(sayHello, 2000);
console.log(limitedHello("sushanth"));//Hello Sushanth
console.log(limitedHello("sushanth"));//Rate limit exceeded

// Task 3: Memoization Function

// Write a function memoize(fn) that returns a memoized version of fn. The memoized function should cache the results of function calls, and return the cached result if the same inputs are provided again.

function memoize(fn){
  const cache = new Map();
  return function(name){
    if(cache.has(name))
    {
      console.log("Returning from cache:", name);
      return cache.get(name);
    }
    const result = fn(name);
    cache.set(name, result);
    return result;
  }
}

function hello(name){
  return `Hi ${name}`;
}

const resp = memoize(hello);
console.log(resp("Sushanth1"));
console.log(resp("Sushanth1"));

// cache is nothing but using map, and checking if it already exists in it.


//** Prototypal inheritence in JS */

// Task 1: Create Inheritance Using Prototypes

// Create a constructor Animal with a method makeSound(). Then create a constructor Dog that inherits from Animal and adds a method bark()

//Parent constructor
function Animal(name)
{
  this.name = name;
}
// Method on Animal prototype
Animal.prototype.makeSound = function()
{
  console.log(`this ${this.name} make sound`);
};

//child constructor
function Dog(name)
{
  //Call Animal constructor to set up name
  Animal.call(this, name);
}

//Inherit from Animal prototype
Dog.prototype = Object.create(Animal.prototype);

//Reser constructor - imp

Dog.prototype.constructor = Dog;

//Add dog specific method
Dog.prototype.bark = function() {
  console.log(`${this.name} barks`);
}

//usage

const animal = new Animal("Generic Animal");
animal.makeSound(); // this Generic Animal make sound

const dog = new Dog("Buddy");
dog.makeSound(); //this buddy make sound - inherited from Animal
dog.bark(); // Buddy barks

// Task 2: Shape and Rectangle Inheritance

// Create a constructor function Shape that takes color as a parameter and has a method getColor() that returns the color.

// Create another constructor Rectangle that inherits from Shape and adds properties width and height. Add a method getArea() to Rectangle that returns the area of the rectangle.

function Shape(color) {
  this.color = color;
  // getColor() 
  // {
  //   return this.color;
  // }
  // remember we cannot define methods in the constructor funtions, unlike ES6  classes. they should go on prototype
}
Shape.prototype.getColor = function() {
  return this.color;
}

function Rectangle(color, width, height) {
  // call shape constrcutor to set the color
  Shape.call(this, color);
  this.width = width;
  this.height = height;
}

//inherit from Shape
Rectangle.prototype = Object.create(Shape.prototype);
Rectangle.prototype.constructor = Rectangle;

//Rectangle specific method
Rectangle.prototype.getArea = function() {
  return this.height * this.width;
}

//Example usage

const shape = new Shape("Red");
console.log(shape.getColor()); // Red

const rect = new Rectangle("Red", 10, 10);
console.log(rect.getColor()); // Red - inherited
console.log(rect.getArea()); //100


//** This and binding context */

// Task 1: Bind the Correct Context

// Create an object person with properties name and a method introduce(). Use the bind() method to ensure the method works correctly when passed to another function.

const Person = {
  name : "Sushanth",
  introduce() {
    console.log(`Hi, this is ${this.name}`)
  }
}

const introduce = Person.introduce.bind({name:"John"}); // if we dont use bind, it will not know the this context, because the Person.introduce call is returning a function that is assigned to new variable
introduce();
Person.introduce();


// Task 2: Using call() to Invoke a Function with Different Contexts

// Write a function introduce() that uses the this keyword to introduce a person by name. Then, invoke introduce() using call() to introduce different people with the same function.

function introduce1() {
  console.log(`Hi, my name is ${this.name}`);
}

// Example objects
const person1 = { name: "Alice" };
const person2 = { name: "Bob" };
const person3 = { name: "Charlie" };

// Using call() to explicitly bind `this`
introduce1.call(person1); // Hi, my name is Alice
introduce1.call(person2); // Hi, my name is Bob
introduce1.call(person3); // Hi, my name is Charlie

// Explanation

// introduce() is a plain function that expects this.name.

// Normally, if you just call introduce(), this would be undefined (in strict mode) or window (in browsers).

// By using call(obj), we explicitly tell JS: “Run this function with this = obj.”

// Task 3: Using apply() to Pass Arguments with Context

// Create a function sum() that accepts two numbers and uses this to access a multiplier value. Then, invoke sum() with different contexts using apply(), passing the numbers as an array.

function sum(a, b) {
  return (a+b) * this.multiplier;
}

// Different context objects
const context1 = {multplier : 2};
const context2 = {multplier : 5};
const context3 = {multplier : 10};

// Using apply() → args must be an array
console.log(sum.apply(context1, [3, 4])); // (3+4)*2 = 14
console.log(sum.apply(context2, [3, 4])); // (3+4)*5 = 35
console.log(sum.apply(context3, [3, 4])); // (3+4)*10 = 70

// Key difference between call, apply, and bind:

// call(thisArg, arg1, arg2, ...) → invokes immediately, args as comma-separated list.

// apply(thisArg, [args]) → invokes immediately, args as array.

// bind(thisArg, ...) → returns a new function with this bound, but doesn’t call immediately.



//-------------

// Async-Await and Promise.all

// Task 1: Async-Await with Promise.all

// Create two functions fetchUser() and fetchPosts(), both returning promises that resolve in 1 second.

// Use async-await and Promise.all to fetch both simultaneously and log the results as part of fetchAllData()

function fetchUser(){
  return new Promise((resolve, reject)=>{
    setTimeout(()=>{
      resolve({name: "Sushanth", url: "http://sushanth.com"})
    }, 1000);
  })
}

function fetchPosts() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([
        { id: 101, title: "Post 1" },
        { id: 102, title: "Post 2" }
      ]);
    }, 1000);
  });
}

async function fetchAllData(){
  console.log("Fetching user and posts...");

  const [user, posts] = await Promise.all([fetchUser(), fetchPosts()]);
  console.log("User:", user);
  console.log("Posts:", posts);
  console.log("✅ All data fetched!");
}

fetchAllData();

// Both fetchUser() and fetchPosts() return promises that resolve in 1 second.

// Promise.all() runs them in parallel, not one after another.

// await pauses until both are finished and returns an array of results.

// Destructuring ([user, posts]) neatly assigns each result.

// ✅ Summary:

// Promise.all = run async tasks concurrently.

// await = wait for completion before moving on.

// Together = clean, efficient async control flow.



// Task 2: Error Handling in Async/Await with Promise.all

// Write two functions fetchSuccess() and fetchFailure(), where fetchSuccess() returns a promise that resolves successfully after 1 second, and fetchFailure() returns a promise that rejects with an error after 1 second.

// Create a function handlePromises() that calls both functions using Promise.all and handles success and failure cases.

// Promise that resolves successfully after 1 second
function fetchSuccess() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("✅ Data fetched successfully!");
    }, 1000);
  });
}

// Promise that rejects after 1 second
function fetchFailure() {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("❌ Failed to fetch data!"));
    }, 1000);
  });
}

// Function to handle both promises
async function handlePromises() {
  try {
    const results = await Promise.all([fetchSuccess(), fetchFailure()]);
    console.log("All results:", results);
  } catch (error) {
    console.error("Error caught:", error.message);
  } finally {
    console.log("Promise handling complete.");
  }
}

// Run it
handlePromises();

// fetchSuccess() resolves after 1 second.

// fetchFailure() rejects after 1 second.

// Promise.all([...]) → if any promise rejects, it immediately rejects the whole group.

// That’s why catch runs with the error message.

// finally always runs — success or failure.

// If you want both results (even if some fail), use Promise.allSettled() instead:

// Task 3: Timeout with Async/Await and Promise.race

// Create a function fetchWithTimeout(promise, timeout) that takes a promise and a timeout value in milliseconds. Use Promise.race() to return the result of the promise if it resolves within the timeout, otherwise return "Timeout exceeded".

function fetchWithTimeout(promise, timeout) {
  // Create a timeout promise that rejects after given ms
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => {
      reject("⏰ Timeout exceeded");
    }, timeout);
  });

  // Race between actual promise and timeout
  return Promise.race([promise, timeoutPromise]);
}

// Simulate an async task that resolves in 2 seconds
function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("✅ Data fetched successfully!");
    }, 2000);
  });
}

// Case 1: Enough timeout → success
fetchWithTimeout(fetchData(), 3000)
  .then(result => console.log("Result:", result))
  .catch(error => console.error("Error:", error));

// Case 2: Too short timeout → timeout error
fetchWithTimeout(fetchData(), 1000)
  .then(result => console.log("Result:", result))
  .catch(error => console.error("Error:", error));

//   Promise.race([promise, timeoutPromise]) → whichever promise settles (resolves/rejects) first wins.

// If the real task finishes first → success.

// If timeout finishes first → rejection with "Timeout exceeded".