// closures are functions
// they remember the env in which they created. It means functions can retain variables which are declared outside of it

//Example

function outer(){
  let counter = 4;
  return function(){
    counter++
    return counter;
  }
}

let increment = outer();
console.log(increment());//5
console.log(increment());//6
