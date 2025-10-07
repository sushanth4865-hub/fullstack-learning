//alert("connected")// never use these alerts in prod env. For learning its fine.

//example 1

//document.querySelector('#id')// we cans #id or .name which select everything matches that and also something like button just like CSS

//getting element
let hold = document.getElementById("changeTextButton");

console.log(hold);

//event listener
document.getElementById("changeTextButton").addEventListener('click', function (){
  let paragraph = document.getElementById("myParagraph");
  console.log(this)
  console.log(paragraph)
  paragraph.textContent = "the paragraph is changed";
}) // use regular function so when we use this it gets the context of caller here in this case is button, if we arrow function, then this would return window which is global context.


//EXAMPLE 2

document.getElementById("highlightFirstCity").addEventListener('click', function(){
  let citiesList = document.getElementById("citiesList");
  // let city = citiesList.firstElementChild; // gives the first element
  citiesList.firstElementChild.classList.add("highlight");
})


//EXAMPLE 3

document.getElementById("changeOrder").addEventListener('click', function(){
  let coffeeType = document.getElementById("coffeeType");
  coffeeType.textContent = "Espresso";
  // to change the styling like CSS
  coffeeType.style.backgroundColor = "brown"
  coffeeType.style.padding = "5px";
})



//Example 4

document.getElementById("addNewItem").addEventListener('click', function(){
  //creating an element - creating a node
  let newItem = document.createElement('li');
  newItem.textContent = "Eggs";
  document.getElementById("shoppingList").appendChild(newItem);
})

//EXAMPLE 5

document.getElementById("removeLastTask").addEventListener("click", function(){
  document.getElementById("taskList").lastElementChild.remove();
})


// EXAMPLE 6

document.getElementById("clickMeButton").addEventListener("click", function(){
  alert("chai code");

})

//EXAMPLE 7

document.getElementById("teaList").addEventListener("click", function(event){// event is what event currently it is on. it is click currently
  console.log(event.target)// prints teaList green tea if clicked on green tea
  if(event.target && event.target.matches('.teaItem')){// only when li with teamItem as class is clicked
    alert("You selected: " + event.target.textContent)
  }
})


// EXAMPLE 8

document.getElementById("feedbackForm").addEventListener('submit', function(event){
  event.preventDefault(); // first thing to do in JS or even in React
  let feedback = document.getElementById("feedbackInput").value
  console.log(feedback)
  document.getElementById("feedbackDisplay").textContent = `Feedback is ${feedback}`
})

//EXAMPLE 9
// there would be so many things we would want to do immediately or after dom is loaded.
document.addEventListener("DOMContentLoaded", function(){
  document.getElementById("domStatus").textContent = "DOM fully loaded";
});

//EXAMPLE 10

document.getElementById("toggleHighlight").addEventListener("click", function(){
  let text = document.getElementById("descriptionText")
  text.classList.toggle('highlight');//access css classes with class list
})