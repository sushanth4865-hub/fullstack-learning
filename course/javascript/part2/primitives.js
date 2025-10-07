// Number

let balance = 120;

console.log(typeof(balance)); // to check what the type of data is

let anotherBalance = new Number(120);

console.log(typeof(anotherBalance));

// every primitive type can be converted into an object just like above

// we often hear as everything is an object.

//-----------------------

//boolean

let isActive = true;
let isReallyActive = new Boolean(true); // not a recommended way


//----------------------

// null and undefined

let firstName;
console.log(firstName);

// prints undefined because variable is defined, but it has no value, so undefined


let firstName1 = null;
console.log(typeof(firstName1)); // prints null

let lastName = undefined;
console.log(typeof(lastName)); // returns undefined

//------------------

//string - is a primitive in JS, why cant everyone follow one standard?

let myString = "Hello";
let myString1 = 'Hola';
let userName = 'sushanth';

let greetMsg = `Hello`;
// backticks can help us to inject vars inside it

let greetMsg1 = `Hello ${userName} !`;

// this is called String interpolation and cannot be done using "" or ''

let demo1 = `Value is ${2*2}`; //can do this too

//--------------------

// symbol - guarantees the uniqueness

let sm1 = Symbol();
let sm2 = Symbol();

console.log(sm1 == sm2); // returns false bcooz they both are unique

let sm3 = Symbol("sushanth");
let sm4 = Symbol("sushanth");

console.log(sm1 == sm2); // returns true

// we are just naming the symbols but values will always be unique




