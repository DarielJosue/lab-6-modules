import {
    addTask,
    toggleTask,
    deleteTask,
    getTasks,
    setTasks,
    getPendingCount,
} from "./modules/tasks.js";

import { saveTasks, loadTasks } from "./modules/storage.js";
import { renderTasks, updateCounter } from "./modules/ui.js";


const form = document.querySelector("#todoForm");
const input = document.querySelector("#taskInput");
const list = document.querySelector("#taskList");
const counter = document.querySelector("#pendingCount");
const error = document.querySelector("#errorMessage");


function init() {
    const storedTasks = loadTasks();
    setTasks(storedTasks);
    render();
}

function render() {
    const tasks = getTasks();
    renderTasks(tasks, list);
    updateCounter(getPendingCount(), counter);
    saveTasks(tasks);
}


form.addEventListener("submit", (e) => {
    e.preventDefault();

    const result = addTask(input.value);

    if (!result) {
        error.textContent = "No se puede agregar una tarea vacía";
        return;
    }

    error.textContent = "";
    input.value = "";
    render();
});


list.addEventListener("click", (e) => {
    const button = e.target;

    if (!button.matches("button")) return;

    const li = button.closest("li");
    const id = Number(li.getAttribute("data-id"));
    const action = button.getAttribute("data-action");

    if (action === "toggle") {
        toggleTask(id);
    }

    if (action === "delete") {
        deleteTask(id);
    }

    render();
});

init();