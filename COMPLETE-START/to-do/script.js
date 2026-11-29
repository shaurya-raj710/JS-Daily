let todo = JSON.parse(localStorage.getItem("todo")) || []

const todoInput = document.getElementById("todoInput")

console.log(todoInput)

const todoList = document.getElementById("todoList")

const todoCount = document.getElementById("todoCount")

const AddButton = document.querySelector(".btn")

const DeleteBtn = document.getElementById("deleteButton")

// initialize and making the code