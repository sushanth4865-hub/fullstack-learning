let car = {
  make: "Toyota",
  model: "Camry",
  year: 2020,
  start: function(){
      retunr `${this.make} car started in ${this.year}`;
  }
}
console.log(car.start())
// above is an object
// to create multiple objects, we can use contructor function
function Person(name, age){
  this.name = name;
  this.age = age;
}
let john = new Person("John", 20);
let sushanth = new Person("Sushanth", 30);
// so using thsi constructor funtion we are ablt to create 2 objects
// ES6
// all functions inside a class are called as method
class Vehicle {
  constructor(make, model)
  {
      this.make = make;
      this.model = model;
  }
  //method
  start(){
      return `${this.model} is a car from ${this.make}`
  }
}
// Inheritence - to borrow some functionality from other classes
class Car extends Vehicle{
  //putting a construcntor is optional here
  drive(){
      return `${this.drive.make} : this is inheritence`
  }
}
let myCar = new Car("Toyota", "Camry");
console.log(myCar.start());
console.log(myCar.drive());
let vehOne = new Vehicle("Toyota", "Camry");
console.log(vehOne.make);

// Encapsulation
// restricts the direct access to object data
class BankAccount {
  #balance = 0;
  deposit(amount) {
      this.#balance += amount;
      return this.#balance;
  }
  getBalance(){
      return `${this.#balance}`;
  }
  
}
let account = new BankAccount()
account.getBalance();
//account.balance // error balance is undefined
//account.#balance // gives it is not accessible outside of the class
//Abstraction - hides the implementation details
class CoffeMachine{
  start(){
      //call DB
      // filter value
      return `Starting the machine`
  }
  brewCoffee() {
      // complex calculation
      return `Brewing coffee`;
  }
  pressStartButton(){
      let msg1 = this.start();
      let mgg2 = this.brewCoffee();
      return `${msg1} + ${msg2}`;
  }
}
let myMachine = new CoffeMachine();
console.log(myMachine.pressStartButton())// so we just call one method without knowing everything else in that class

// Polymorphism
// ability of something to have or to be displayed in more than one form.
// somthing that can take multiple forms

class Bird {
  fly(){
      return `Flying....`
  }
}
class Penguin extends Bird {
  fly(){
      return `Penguins cant fly`;
  }
}
let bird = new Bird();
let penguin = new Penguin();
console.log(bird.fly());
console.log(penguin.fly());
// here method names are same but behavior is different called polymorphism
// STATIC method
// only can be called by that class
class Calculator{
  static add(a, b){// static can be used for methods, variable, etc
      return a+b;
  }
}
let miniCal = new Calculator();
console.log(miniCal.add(2,3))// error saying add()  is not a function since it is static
// so what is the use case of static method then
console.log(Calculator.add(2,3)); // this works, here we are creating object/instance rather calling add() using Class itself.

// GETTERS AND SETTERS
// more control is always good in programming.
class Employee{
  #salary;
  constructor(name, salary){
      this.name = name;
      this.#salary = salary // _ is not doing anyhitng at all
  }
  get Salary(){ //must be get
      return `you are not allowed to see salary`;
  }
  set Salary(value){
      if(value<0){
          console.error("Invalid salary");
      }
      else{
          this._salary = value;
      }
  }
}
let emp = new Employee("Alice", -50000);
console.log(emp._salary);
// salary is accessible to everyone, how can we restrict it
// so used #salary

