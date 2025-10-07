let computer = {cpu: 12}
let lenova = {screen: "HD"}
let abccomp = {};
console.log(computer); // {cpu:12}
console.log(`computer`, computer.__proto__) // two underscores __ is called dunder
// prints computer [Object: null prototype] {}
let apple = {
    screen : "HD",
    __proto__: computer //linking to computer object which in Java we use by classes and inheritence using extends
}
console.log(`apple `, apple.__proto__);
//prints apple {cpu:12}

let genericCar = {tyres: 4}
let tesla = {
    driver: "AI"
}
Object.setPrototypeOf(tesla, genericCar)
console.log(`Tesla `, tesla) // tesla { driver : 'AI' }
console.log(`Tesla `, genericCar)// tesla { tyres: 4 }
console.log(`Tesla `, tesla.tyres) // tesla 4
console.log(`Tesla `, Object.getPrototypeOf(tesla))// tesla { tyres: 4 }
//above is better way than using dunder to access prototype
