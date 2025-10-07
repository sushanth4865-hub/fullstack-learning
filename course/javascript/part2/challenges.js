// for loop that loops thru array and stops when it finds chai

let teas = ['green tea', 'black tea', 'chai'];
let tea = 'chai';
let selectedTeas = [];
for(let i=0; i<teas.length; i++)
{
  if(teas[i] === tea)
  {
    break;
  }
  else {
    selectedTeas.push(teas[i]);
  }
}
console.log(selectedTeas);

// for loop that loops thru array and skips Paris. Store other cities in array names visitedCities

let cities = ['London', 'New York', 'Paris', 'Berlin'];
let visitedCities = [];

for(let i = 0; i< cities.length; i++)
{
  if(cities[i] !== 'Paris')
  {
    visitedCities.push(cities[i]);
  }
}
console.log(visitedCities);

// use a for-of loop to loop thru array [1,2,3,4,5] and stop when 4 is found. store the numbers before 4 in the array named smallNumbers

let numbers = [1,2,3,4,5];
let smallNumbers = [];

for (const number of numbers) {
  if(number === 4)
  {
    break;
  } else {
    smallNumbers.push(number)
  }
}
console.log(smallNumbers);

// for-of loop to iterate thru an array and skip 'herbal tea'. Store the result in preferredTeas

let teas1 = ['chai', 'green tea', 'herbal tea', 'black tea'];
let preferredTeas = [];

for (const tea of teas1) {
  if(tea === 'herbal tea')
  {
    continue;
  }
  preferredTeas.push(tea)
}
console.log(preferredTeas);

// for-in loop to loop thru an object containing city populations. Stop the loop when population of Berlin is found and store all previous ones in object named cityPopulations

let cityPopulation = {
  "London" : 8900000,
  "New York" : 8400000,
  "Paris" : 22000000,
  "Berlin" : 3500000
}
let cityPopulations = {};
console.log(Object.keys(cityPopulation)) // prints out ['London', 'New York', 'Paris', 'Berlin']
console.log(Object.values(cityPopulation)) // prints out [890000, 840000, 2200000, 3500000]

for (const city in cityPopulation) {
  if(city === "Berlin")
  {
    break;
  }
  cityPopulations[city] = cityPopulation[city];
}
console.log(cityPopulations);


//for-each loop, stops when chai is found and store in array named availableTeas.

let teaCollection = ["earl grey", "green tea", "chai", "oolong tea"];
let availableTeas = [];

teaCollection.forEach(function(tea){
  if(tea === "chai") {
    // break; break and continue wont work inside function
    return; // foreach here loop through each element and runs the function define in it
  }
  availableTeas.push(tea);
});
console.log(availableTeas);

// for-each loop. skip Sydney and store others in new array named travelledCities

let allCities = ["berlin", 'tokyo', 'sydney'];
let travelledCities = [];

allCities.forEach(function(city){
  if(city === "sydney")
  {
    return
  }
  travelledCities.push(city);
});
console.log(travelledCities);

// function can be either written as
// function (city) {

// } or arrow function

// city => {

// }

// for loop iterates thru and skip value 7 and multiply rest by 2, result in a new array called doubledNumbers

let numbers1 = [2,5,7,9];
let doubledNumbers = [];

for(let i=0; i<numbers1.length; i++)
{
  if(numbers1[i] === 7)
  {
    continue
  } else {
    doubledNumbers.push(numbers1[i]*2);
  }
}
console.log(doubledNumbers);