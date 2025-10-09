document.addEventListener('DOMContentLoaded', ()=>{
  const todoInput = document.getElementById("todo-input");
const addTaskButton = document.getElementById("add-task-btn");
const todoList = document.getElementById("todo-list");

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

tasks.forEach((task) => renderTasks(task));

addTaskButton.addEventListener('click', ()=>{
  const taskText = todoInput.value.trim()
  if(taskText === "") return;

  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
  }

  tasks.push(newTask);
  saveTasks();
  renderTasks(newTask);
  todoInput.value=""//clear input
  console.log(tasks);
})

//get tasks from local storage
//as soon as page loads, we also want read tasks from local storage and display them
function renderTasks(task){
  const li = document.createElement('li');
  li.setAttribute('data-id', task.id)
  li.innerHTML = `
  <span>${task.text}</span>
  <button>delete</delete>
  `;

  li.querySelector('button').addEventListener('click', (e)=>{
    e.stopPropagation() //prevent toggle from firing
    tasks = tasks.filter(t=>t.id !== task.id);
    li.remove();
    saveTasks();
  })
  todoList.appendChild(li);
}
//local storage
function saveTasks(){
  localStorage.setItem('tasks', JSON.stringify(tasks))
  //localStorage API will be invoked with just calling this keyword
  //JSON another API to convert to strings and back to string using parse

}
})