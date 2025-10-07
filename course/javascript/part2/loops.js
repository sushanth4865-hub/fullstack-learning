// sum of all numbers from 1 to 5 and store in sum

let sum = 0;
let i = 1;
while(i<6)
{
  let temp = 0;
  sum = sum+i; // sum +- i;
  i++;
}
console.log(sum);

// loop that counts down from 5 to 1 and stores the numbers in an array countdown

let countdown = [];
let j = 5;
let count = 0;
while(j>=1){
  count = count+j;
  countdown.push(count);
  j--;
}
console.log(countdown);

//do-while loop that prompts a user to enter their favorite tea types until they enter stop. store each type in array called teaCollection.

// let teaCollection = [];
// let tea;

// do{
//   tea = prompt("Enter your fav tea. Type stop to finish") // prompt is used to allow to enter values from console
//   if(tea!=="stop"){
//     teaCollection.push(tea);
//   }
// }while(tea!="stop");
// console.log(teaCollection);

// note - prompt wont work in node js since it JS function and browser thing, need to run this in browser by going to inspect and running code into console


let total = 0;
let k = 1;
do {
  total = total+k;
  k++
}while(k<=3)

// for loop that multiplies each element in the array by 2 and stores result in multipliesNumbers array

let multipliesNumbers = [];
let numbers = [2, 4, 6];
for(let i=0; i< numbers.length; i++)
{
  let temp = numbers[i]*2;
  multipliesNumbers.push(temp);
}
console.log(multipliesNumbers);