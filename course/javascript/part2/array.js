let teaFlavours = ["green tea", "black tean", "oolong teea"];

// let teaFlavours = new Array ("green tea"); can write like this too
let firstTea = teaFlavours[0];// assigning first Strig in an array to a variable

// --------------------

let cities = ["London", "Tokyo", "Paris", "New York"];
let favouriteCity = cities[2];

//----------------------
cities[2] = "Japan"; // chnaging the value of second element in the array

//how to add elements to an array
cities[2] = "Berlin"; // adds Berlin to second position

// what if we dont know array length
cities[cities.length] = "Berlin" // good practice
cities.push("Berlin"); //best to use this, it just adds element to the end of the array

//remove an element from an array
let lastCity = cities.pop() // removes the last element in an array, it removes and also hold the removed value to the variable.

//--------------------
let popularFlavours = ["green tea", "black tean", "oolong teea"];
let softCopyTeas = popularFlavours;
popularFlavours.pop();
console.log(popularFlavours); // prints green tea and black tea only
console.log(softCopyTeas); // here also prints green team and black tea only
// even though pop is after assignment, it impacted both arrays which is called as soft copy. This is not the case in variables. Because arrays and objects values are stored in memory and variables are just given reference to the same value. For variables, its a different story.

//-------------- hard copy of array
let popularFlavours1 = ["green tea", "black tean", "oolong teea"];
let hardCopy = [...popularFlavours1];
// or we can use 
// let hardCopy = popularFlavours1.slice();
popularFlavours1.pop();
console.log(hardCopy); // will now print all teas even though one was popped in popularFlavours1

// --------- merging of two arrays
let europeanCities = ["Paris", "Rome"];
let asianCities = ["Tokyo", "Bangkok"];
// let worldCities = europeanCities + asianCities; // this converts to string and display Prais,RomeTokyo,Bangkok

// let worldCities = [europeanCities + asianCities]; // this will create a 2-D array like [['Paris', 'Rome'], ['Tokyo', 'Bangkok']]

let worldCities = europeanCities.concat(asianCities); // this will give right merging

//-- check if name exists in a array

let cities = ["Tirupati", "Banglore"];
let isTirupatiInList = cities.includes("Tirupati"); // return true, case sensitive
