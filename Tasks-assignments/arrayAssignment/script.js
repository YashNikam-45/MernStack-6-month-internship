let toDos = []

const toDoInputEl = document.querySelector("#toDoInput");
const addTaskEl = document.querySelector("#addTask");
const clearAllEl = document.querySelector("#clearAll")
const listOfTodoEl = document.querySelector("#listOfTodo")

addTaskEl.addEventListener('click', () => {
    let taskTitle = toDoInputEl.value
    toDos.push(taskTitle)
    toDoInputEl.value = ""
    renderToDos()
})

clearAllEl.addEventListener('click', () => {
    toDos = []
    renderToDos();
})


function renderToDos() {
    if (toDos.length == 0) {
        listOfTodoEl.textContent = "NO TASKS AVAILABLE";
    } else {
        listOfTodoEl.innerHTML = toDos.map((toDo, i) => {
            return `
            <li class="list-group-item d-flex justify-content-between align-items-center">
                    ${toDo}
                    <button class="btn btn-danger btn-sm" onclick="deleteToDo(${i})">
                        Delete
                    </button>
             </li>
            `;
        }).join("");
    }
}

function deleteToDo(i){
    toDos.splice(i, 1)
    renderToDos()
}