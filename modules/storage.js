const STORAGE_KEY = "tasks";

export function saveTasks(tasks) {
    const data = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, data);
}

export function loadTasks() {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) return [];

    return JSON.parse(data);
}