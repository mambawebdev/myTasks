// Variable Declarations

const taskInput = document.getElementById("text-input");
const addTaskBtn = document.getElementById("add-task");
const todosList = document.getElementById("todos-list");
const itemsLeft = document.getElementById("items-left");
const clearCompletedBtn = document.getElementById("clear-completed");
const emptyState = document.querySelector(".empty-state");
const dateEl = document.getElementById("date");
const filters = document.querySelectorAll(".filter");

let todos = [];
let currentFilter = "all";



const updateItemsCount = () => {
    const uncompletedTasks = todos.filter(todo => !todo.completed);
    itemsLeft.textContent = `${uncompletedTasks.length} item${
        uncompletedTasks.length !== 1 ? "s" : ""
    } left` 
}

const filterTodos = (filter) => {
    switch(filter){
        case "active":
            return todos.filter(todo => !todo.completed)
        case "completed":
            return todos.filter(todo => todo.completed)
        default:
            return todos;       
    }
}

const checkEmptyState = () => {
    const filteredTasks = filterTodos(currentFilter);
    if(filteredTasks.length === 0){
        emptyState.classList.remove("hidden")
    }else{
        emptyState.classList.add("hidden");
    }
}

const saveToDoItem = () => {
    localStorage.setItem("todo", JSON.stringify(todos))
    updateItemsCount();
    // Make sure the user is on the correct tab
    checkEmptyState();
}

const toggleTodo = (id) => {
    todos = todos.map(task => {
        if(task.id === id){
            return {...task, completed: !task.completed}
        }

        return task;
    })

    saveToDoItem()
    renderToDos()
}

const deleteToDo = (id) => {
    todos = todos.filter(todo => todo.id !== id);
    saveToDoItem()
    renderToDos();
}
 
const renderToDos = () => {
    todosList.innerHTML = "";
    // Update the INNERHTML

    const filteredTasks = filterTodos(currentFilter);

    filteredTasks.forEach(todo => {
        
        // Create List Item for Task
        const taskItem = document.createElement("li");
        taskItem.classList.add("todo-item");
        if(todo.completed) taskItem.classList.add("completed");
        
        // Create Checkbox container
        const checkboxContainer = document.createElement("label");
        checkboxContainer.classList.add("checkbox-container");

        // Create Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.classList.add("todo-checkbox");
        checkbox.checked = todo.completed;
        checkbox.addEventListener("change", () => {
            toggleTodo(todo.id)
        })

        // Create Checkmark
        const checkmark = document.createElement("span");
        checkmark.classList.add("checkmark");

        // Update UI

        checkboxContainer.appendChild(checkbox)
        checkboxContainer.appendChild(checkmark)

        // Create task Text element
        const taskText = document.createElement("span");
        taskText.classList.add("todo-item-text");
        taskText.textContent = todo.text;

        // Create Delete Btn
        const deleteBtn = document.createElement("button");
        deleteBtn.classList.add("delete-btn");
        deleteBtn.innerHTML = `<i class="fas fa-times"></i>`
        deleteBtn.addEventListener("click",  () => deleteToDo(todo.id));

        taskItem.appendChild(checkboxContainer);
        taskItem.appendChild(taskText);
        taskItem.appendChild(deleteBtn);

        todosList.appendChild(taskItem);
    })
    taskInput.value = "";
}

const addToDo = (text) => {
    if(text.trim() === ""){
        // There is no data in the field
        return;
    }else{
        const toDoItem = {
            id: Date.now(),
            text,
            completed: false,
        }
        // Update array
        todos.push(toDoItem);
    }

    saveToDoItem();

    /* UPDATES UI */
    renderToDos()
}

const clearCompleted = () => {
    todos = todos.filter(task => !task.completed);
    saveToDoItem()
    renderToDos();
}

addTaskBtn.addEventListener("click", () => {
    addToDo(taskInput.value)
})

taskInput.addEventListener("keydown", (ev) => {
    if(ev.key === "Enter"){
        addToDo(taskInput.value);
    }
})

clearCompletedBtn.addEventListener("click", clearCompleted)

const loadTasks = () => {
    const storedTasks = localStorage.getItem("todo")
    if(storedTasks) todos = JSON.parse(storedTasks);
    renderToDos();
    checkEmptyState();
    saveToDoItem()
}

const setActiveFilter = (filter) => {
    // Capturing data-filter attribute from HTML element
    // to determine what state we are in
    currentFilter = filter;

    filters.forEach(item => {
        if(item.getAttribute("data-filter") === filter){
            item.classList.add("active");
        }else{
            item.classList.remove("active");
        }
    })
    
    renderToDos()
}

filters.forEach(filter => {
    filter.addEventListener("click", () => {
        setActiveFilter(filter.getAttribute("data-filter"))
    })
})

const setDate = () => {
    const options = {
        weekday: "long",
        month: "short",
        day: "numeric"
    }
    const today = new Date();
    dateEl.textContent = today.toLocaleDateString("en-US", options);
}

window.addEventListener("DOMContentLoaded", () => {
    loadTasks()
    updateItemsCount();
    setDate();
})
