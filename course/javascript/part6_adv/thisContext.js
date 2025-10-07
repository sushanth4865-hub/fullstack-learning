const person = {
  name: "Sushanth",
  age: 31,
  greet(){
    console.log(`Hi, I am ${this.name}`)
  }
}

person.greet();

const greetFunction = person.greet
greetFunction(); // Hi, I am undefined. since it is assigned to something else, context is missing

// to acheive it, we need to bind it

const bindGreet = person.greet.bind({name: "John"}) // we are giving name to the context here using bind, so it wont be undefined

bindGreet();

// bind, call and apply