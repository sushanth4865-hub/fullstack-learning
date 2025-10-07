// Asynchronous

function sayHello() {
  console.log(`Hello Sushanth`)

}

setTimeout(()=> {
  sayHello();
}, 4000);

for (let index = 0; index < 10; index++) {
  console.log(index);
}

// If i run this, JS doesn't go in sequence and wait for 4 secs to write Hello and then executes loop
// it follows async nature, where it executes loop first, and then in 4 secs `Hello Sushanth` will be printed.