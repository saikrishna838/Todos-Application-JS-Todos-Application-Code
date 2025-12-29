// button & UnorderedList id got here
let todoItemsContainer = document.getElementById("todoItemsContainer");
let addTodoButton = document.getElementById("addTodoButton");


//  Defined todoList
let todoList = [{
        text: "Learn HTML",
        uniqueNo: 1
    },
    {
        text: "Learn CSS",
        uniqueNo: 2
    },
    {
        text: "Learn JavaScript",
        uniqueNo: 3
    }
];

// todoList length
let todosCount = todoList.length;


// Creating function and aruguments to toggle label elements
function onTodoStatusChange(checkboxId, labelId) {
    let checkboxElement = document.getElementById(checkboxId);
    let labelElement = document.getElementById(labelId);

    labelElement.classList.toggle('checked');
}


// Creating Function of Deleting Items in todoItemsContainer(<ul></ul>) and also adding Arguments here itself 
function onDeleteTodo(todoId) {
    let todoElement = document.getElementById(todoId);

    todoItemsContainer.removeChild(todoElement);
}


// Creating  function Li, input, label, delete icon in these Function 
function createAndAppendTodo(todo) {
    let todoId = 'todo' + todo.uniqueNo;
    let checkboxId = 'checkbox' + todo.uniqueNo;
    let labelId = 'label' + todo.uniqueNo;


    //    creating List HTML Elements
    let todoElement = document.createElement("li");
    todoElement.classList.add("todo-item-container", "d-flex", "flex-row");
    todoElement.id = todoId;
    todoItemsContainer.appendChild(todoElement);


    // Creating Input HTML Elements
    let inputElement = document.createElement("input");
    inputElement.type = "checkbox";
    inputElement.id = checkboxId;

    // calling function (onTodoStatusChange(checkboxId, labelId))
    inputElement.onclick = function() {
        onTodoStatusChange(checkboxId, labelId);
    }


    // Adding Input (chek) to the List (<li></li>)
    inputElement.classList.add("checkbox-input");
    todoElement.appendChild(inputElement);



    // Creating Container For Label and Delete Container
    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", "d-flex", "flex-row");
    todoElement.appendChild(labelContainer);


    //Creating Label Element
    let labelElement = document.createElement("label");
    labelElement.setAttribute("for", checkboxId);
    labelElement.id = labelId;
    labelElement.classList.add("checkbox-label");
    labelElement.textContent = todo.text;
    labelContainer.appendChild(labelElement);

    // creating Container for Delete
    let deleteIconContainer = document.createElement("div");
    deleteIconContainer.classList.add("delete-icon-container");
    labelContainer.appendChild(deleteIconContainer);


    // Creating Delete Icon
    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");


    // Creating onclick event for Delete
    deleteIcon.onclick = function() {
        onDeleteTodo(todoId);
    };

    // Adding Delete Icon to Delete Container
    deleteIconContainer.appendChild(deleteIcon);
}


// Iteration of todoList
for (let todo of todoList) {
    createAndAppendTodo(todo);
}


// creating user Input of todo Items
function onAddTodo() {
    let userInputElement = document.getElementById("todoUserInput");
    let userInputValue = userInputElement.value;

    if (userInputValue === "") {
        alert("Enter Valid Text");
        return;
    }

    todosCount = todosCount + 1;


    // creating New todo such that user input willa take text and  unique no as count
    let newTodo = {
        text: userInputValue,
        uniqueNo: todosCount
    };

    createAndAppendTodo(newTodo);
    userInputElement.value = "";
}


// calling the function onAddTodo() such that by  clicking on add button new user inputs will add to New List and will apeend to createAndAppendTodo
addTodoButton.onclick = function() {
    onAddTodo();
}