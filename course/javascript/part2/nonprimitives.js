let userName = {
  firstName: "Sushanth",
  isLoggedIn: true
};
// for object, a larger space will be reserved in memory
console.log(userName); 
console.log(typeof(userName)); //object
console.log(userName.firstName); // Sushanth

userName.firstName = "Mr. S"; // values is changed in the memory now
console.log(userName.firstName); // Mr. S

userName.lastName = "kasi"; // we can add properties to object like this also
console.log(userName.lastName); // kasi

console.log(userName); // prints out all the properties of the object

// other way to access values is ['']

let userName = {
  "first name": "Sushanth", // if space should we in quotes
  isLoggedIn: true
};

console.log(userName["first name"]); //cant be accessed using userName.first name
console.log(userName["isLoggedIn"]);


//---------------------

const userName = {
  firstName: "Sushanth",
  isLoggedIn: true
};

// so if obect is declared with const, everything shown above is possible except reassigning the object

// Arrays - collection of things

let heros = ["a", "b", "c", true];

let anotherUser = ["Sushanth", true];
console.log(anotherUser[0]);

// JS does lot of implicit conversion

let isValue = true;
console.log(isValue + 1); // 2 converts isValue to 1

let isValue1 = "2abc";
console.log(isValue1); //NaN
console.log(typeof(isValue1)); //number type of NaN is also a number

// implicit conversion is not very good and confusion

// JS is dynamically types, Java is strongly typed

