function makeTea(typeOfTea){ //makeTea is function name and typeOfTea is parameter
  return `making ${typeOfTea}`;
  console.log(makeTea); // this line wont be executed since its after return statement.
}

let result = makeTea("green tea");
console.log(result);


/* 
2. function named orderTea that takes one parameter teaType. Inside this function create another function named confirmOrder that returns a msg like "Order confirmed for chai". Call confirmOrder from within orderTea and return the result
*/

function orderTea(teaType){
  return confirmOrder();
  function confirmOrder(){
    return "Order confirmed for chai";
  }
}

let result1 = orderTea("chai");
console.log(result1);

/*
3. Write an arrow function named calculateTotal that takes 2 params price and quantity. should return total cost by multiplying price and quantity. store the result in totalCost
*/

const calculateTotal = (price, quantity) => {
  return price * quantity;
} // can be written as in a single line with implicit return
// const calculateTotal = (price, quantity) => price * quantity; this all must be in 1 line
let totalCost = calculateTotal(499, 100);
console.log(totalCost);

// arrow function has this context which is window on browser but it cannot be passed to elsewhere unlike normal function


/*
4. function named processTeaOrder that takes another function makeTea, as a param and calls it with the argument earl grey. Return the result of caling makeTea
*/
function makeTea(typeOfTea){
  return `maketea: ${typeOfTea}`;
}
function processTeaOrder(teaFunction){
  return teaFunction('earl grey');
}
let order = processTeaOrder(makeTea); // this calls line processTeaOrder function with makeTeam function as an argument. so makeTea function is called with 'earl grey' as argument
console.log(order);

// the above is called first class function and it means functions is treated like a variable. Function can be passed as argument to another function, can be returned by another function and can be assigned as a value to a variable.

/*
5. 
*/

function createTeaMaker(){
  return function (teaType){
    return `Making ${teaType}`;
  }
}

let teaMaker = createTeaMaker();
console.log(teaMaker);// return as [Function (anonymous)]
console.log(teaMaker()); //returns as Making undefined
console.log(teaMaker("chai")); //return as Making chai

// all the inner functions can access variables of outer functions.
