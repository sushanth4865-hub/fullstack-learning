// check if number greater than other number

let num1 = 5;
let num2 = 8;

if(num1>num2) { // if need to have boolean results
console.log("num1 is greater than num2");
} else {
  console.log("num1 is not greater than num1");
}

// check if string is equal to another string

let userName = "sushanth";
let secondUser = "sravya";

if (userName == secondUser)// !=
{
  console.log("same users");
} else {
  console.log("different users");
}

//checking if a variable is number or not

let score = 44;
let score1 = "44"
if(typeof(score) === 'number')
{
  console.log("this is a number");
} else {
  console.log("this is not a number");
}

if(typeof(score1) === 'string')
  {
    console.log("this is a string");
  } else {
    console.log("this is not a string");
  }

  //checking if boolean value is true or false
  
  let isMatchFound = false;
  if(isMatchFound)
  {
    console.log("match found");
  } else {
    console.log("match not found");
  }

  //check if array is empty or not

  let items = [];
  if(items.length === 0)
  {
    console.log("array is empty")
  }