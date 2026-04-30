let tasks = [];
let taskId = 1;

export function setTasks(newTasks) {
    tasks = newTasks;
}

export function getTasks() {
    return tasks;
}

export function addTask(text) {
    const cleanText = text.trim();

    if (cleanText === "") return null;

    const newTask = {
        id: taskId++,
        text: cleanText,
        completed: false,
    };

    tasks.push(newTask);
    return newTask;
}

export function toggleTask(id) {
    tasks.forEach((task) => {
        if (task.id === id) {
            task.completed = !task.completed;
        }
    });
}

export function deleteTask(id) {
    const index = tasks.findIndex((task) => task.id === id);

    if (index !== -1) {
        tasks.splice(index, 1);
    }
}

export function getPendingCount() {
    let count = 0;

    tasks.forEach((task) => {
        if (!task.completed) count++;
    });

    return count;
}