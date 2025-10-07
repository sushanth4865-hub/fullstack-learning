// constructor function is similar to constructor in Java
// that helps to create objects using new operator.
function greet(name) {
  console.log(`Hello`);
}
// capital letter P for constructor function - best practice
function Person(name, age) {
  this.name = name;
  this.age = age;
}
function Car(make, model){
  this.make = make;
  this.model = model;
}
let myCar = new Car("Toyota", "Camry");
console.log(myCar); // Car {make:'Toyota', model:'Camry'}
// above creates a new object
//constructor function just like object can have function defined.
function Tea(type) {
  this.type = type;
  this.describe = function(){
      return `this is cup of a ${type}`
  
  }
}
let lemonTea = new Tea("lemon tea");
console.log(lemonTea);
console.log(lemonTea.describe()); //return this is cup of lemon tea
//constructor function with prototype
function Animal(species) {
  this.species = species;
}
Animal.prototype.sound = function(){
  return `${this.species} makes a sound`;
}
let dog = new Animal("dog");
console.log(dog.sound())// prints dog makes a sound


// Error
function Drink(name) {
  if(!new.target)
  {
      throw new Error("Drink must be called with new keyword");
  }
  this.name = name;
}
let tea = new Drink("tea");
let coffee = Drink("coffee");// this throws error
