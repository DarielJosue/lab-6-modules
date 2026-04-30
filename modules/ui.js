export function renderTasks(tasks, taskList) {
    taskList.textContent = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.classList.add("task-item");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.setAttribute("data-id", task.id);

        const span = document.createElement("span");
        span.textContent = task.text;
        span.classList.add("task-text");

        const actions = document.createElement("div");

        const completeBtn = document.createElement("button");
        completeBtn.textContent = "Completar";
        completeBtn.classList.add("complete-btn");
        completeBtn.setAttribute("data-action", "toggle");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Eliminar";
        deleteBtn.classList.add("delete-btn");
        deleteBtn.setAttribute("data-action", "delete");

        actions.append(completeBtn, deleteBtn);
        li.append(span, actions);
        taskList.appendChild(li);
    });
}

export function updateCounter(count, element) {
    element.textContent = count;
}