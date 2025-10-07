//Write a function stringToNumber that takes a string input and tries to convert it to a number. If the conversion fails, return "Not a number".

function stringToNumber(input){
  
  let number = Number(input); //Number() to convert to number or we can use parseInt()
  if(isNaN(number))
  {
    return("Not a number");
  }
  return number;
}
let number = stringToNumber("25");
let number1 = stringToNumber("123abc");
console.log(number);
console.log(number1);

//Write a function flipBoolean that takes any input and converts it to its boolean equivalent, then flips it. For example, true becomes false, 0 becomes true, etc.

function flipBoolean(input) {
  let bool = Boolean(input);
  return !bool;
}

// Write a function whatAmI that takes an input and returns a string describing its type after conversion. If it's a number, return "I'm a number!", if it's a string, return "I'm a string!"

function whatAmI(input){
  let res = typeof(input);
  return `I'm a ${res}!`;
}

//Write a function isItTruthy that takes an input and returns "It's truthy!" if the value is truthy in JavaScript, or "It's falsey!" if it's falsey.

function isItTruthy(input) {
  let res = Boolean(input);
  if(res === true)
  {
    return `It's truthy!`
  }else{
    return `It's falsey!`
  }
}

//OTHER CONVERSIONS

//NUMBER TO STRING
String(123);        // "123"
(123).toString();   // "123"
123 + ""            // "123" (quick trick)

//BOOLEAN TO NUMBER
Number(true);   // 1
Number(false);  // 0
Boolean(1);     // true
Boolean(0);     // false

//BOOLEAN TO STRING
String(true);   // "true"
String(false);  // "false"
Boolean("hi");  // true  (non-empty string is true)
Boolean("");    // false (empty string is false)

//NULL & UNDEFINED
Number(null);      // 0
Number(undefined); // NaN
String(null);      // "null"
String(undefined); // "undefined"
Boolean(null);     // false
Boolean(undefined);// false

//ARRAYS/OBJECTS TO STRING/NUMBER
String([1,2,3]);  // "1,2,3"
Number([1]);      // 1
Number([1,2]);    // NaN
String({a:1});    // "[object Object]"
JSON.stringify({a:1}); // '{"a":1}'   ✅ (proper way)

//DATE CONVERSIONS
let d = new Date("2025-08-30");
Number(d);       // 1756512000000 (timestamp)
d.toString();    // "Sat Aug 30 2025 ..."
d.toISOString(); // "2025-08-30T00:00:00.000Z"


//false, 0, -0, 0n, "", null, undefined, NaN
// all above values equals to false rest are true


//ARRAY CHALLENGES

//Write a function filterNumbers(arr) that returns only numbers from a mixed array

// should first check if its array
// then should elements be converted and checked if number for eg: true can be coverted as 1 and then it can be included
//typeOf(NaN) also gives number, so exclude that

function filterNumbers(arr){
  let newArr = [];
  for (const element of arr) {
    console.log(typeof(element));
    if(typeof(element)!==typeof(number)){
      arr.pop(element)
    }
  }
  return arr;
}
let arr = [1, 2, 3, "Sushanth". NaN];
let newArr = filterNumbers(arr);
console.log(newArr);

//Write a function reverseArray(arr) that reverses the array

function reverseArray(arr) {
  if(Array.isArray(arr)) {
    return "Not an array";
  }
  return arr.slice().reverse();
}

// another way

function reverseArray1(arr) {
  if(Array.isArray(arr)) {
    return "Not an array";
  }
  let result = [];
  for(let i = arr.length - 1; i>=0; i--) {
    result.push(arr[i]);
  }
}

//Task 3: Find Maximum in an Array

// Write a function findMax(arr) that returns the largest number in the array

function findMax(arr) {
  if(!Array.isArray(arr)) {
    return "Not an array";
  }
  let max = 0;
arr.forEach(element => {
    if(Number(element)>max)
    {
      max = element;
    }
  });
  return max
}
let num = [0, -2, NaN, null];
let res = findMax(num);
console.log(res);

// Task 4: Remove Duplicates from an Array

// Write a function removeDuplicates(arr) that returns a new array with all duplicates removed

function removeDuplicates(arr) {
  if(!Array.isArray(arr)){
    return "Not an array";
  }
  return arr.filter((item, index) => arr.indexOf(item) === index); //indexOf return first occurence of item, if it and current index are not same, then it means item is second occurrence and it filters
}

let arr1= [1,1 , 2, 3, 4 ,4];
let res1 = removeDuplicates(arr1);
console.log(res1);

//another way

function removeDuplicates1(arr) {
  if(!Array.isArray(arr)){
    return "Not an array";
  }
  let seen = {};
  let result = [];
  for (const item of arr) {
    if(!seen[item])
    {
      seen[item] = true;
      result.push(item);
    }
  }
  return result;
}

let arr2= [1,1 , 2, 3, 4 ,4];
let res2 = removeDuplicates(arr2);
console.log(res1);


//LOOPS CHALLENGES

// Write a function sumOfN(n) that returns the sum of the first n natural numbers

function sumOfN(n) {
  if (typeof n !== "number" || n < 1) return "Invalid input";
  let sum = 0;
  for(let i = 0; i<=n; i++)
  {
    sum += i;
  }
  return sum;
}
let res3 = sumOfN(5);
console.log(res3);

//Write a function printMultiplicationTable(n) that returns the multiplication table for n. Values return in the array must be of the format 2 * 2 = 4

function printMultiplicationTable(n) {
  if (typeof n !== "number" || n < 1) return "Invalid input";

  let table = [];
  for (let i = 1; i <= 10; i++) {
    table.push(`${n} * ${i} = ${n * i}`);
  }
  return table;
}

// Write a function countVowels(str) that returns the number of vowels (in both lower & uppercase) in the given string str.

function countVowels(str) {
  if (typeof str !== "string") return "Invalid input";

  let count = 0;
  const vowels = "aeiouAEIOU";

  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
