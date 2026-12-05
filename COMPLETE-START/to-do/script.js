let todo = JSON.parse(localStorage.getItem("todo")) || []

const todoInput = document.getElementById("todoInput")

console.log(todoInput)

const todoList = document.getElementById("todoList")

const todoCount = document.getElementById("todoCount")

const AddButton = document.querySelector(".btn")

const DeleteBtn = document.getElementById("deleteButton")

// initialize and making the code

document.addEventListener("DOMContentLoaded", function(){

    AddButton.addEventListener("click", addTask())
    todoInput.addEventListener("keydown",function(event){
        if(event.key==="Enter"){
            event.preventDefault()
            addTask()
        }

    })
    DeleteBtn.addEventListener("click", deleteAll())
    displayTasks();
})


function addTask(){

    

}

function deleteAll(){

}

function displayTasks(){

    
}