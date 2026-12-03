
const TASKS_KEY = "studysyncTasks";

function getTasks() {
    try {
        return JSON.parse(localStorage.getItem(TASKS_KEY)) || [];
    } catch {
        return [];
    }
}

function saveTasks(tasks) {
    localStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
}

function renderTasks() {
    const taskList = document.getElementById("taskList");
    const taskSummary = document.getElementById("taskSummary");

    if (!taskList || !taskSummary) return;

    const tasks = getTasks();
    taskList.innerHTML = "";

    const remaining = tasks.filter(task => !task.completed).length;

    taskSummary.textContent =
        `${remaining} tasks remaining out of ${tasks.length}`;

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.className = `task-item ${task.completed ? "completed" : ""}`;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Complete task");

        checkbox.addEventListener("change", () => {
            const updatedTasks = getTasks();
            const selected = updatedTasks.find(t => t.id === task.id);

            if (selected) {
                selected.completed = checkbox.checked;
                saveTasks(updatedTasks);
                renderTasks();
            }
        });

        const span = document.createElement("span");
        span.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "✕";
        deleteButton.className = "delete-task";
        deleteButton.setAttribute("aria-label", "Delete task");

        deleteButton.addEventListener("click", () => {
            const updatedTasks = getTasks().filter(t => t.id !== task.id);
            saveTasks(updatedTasks);
            renderTasks();
        });

        li.append(checkbox, span, deleteButton);
        taskList.appendChild(li);
    });
}

export function initTasks() {
    const input = document.getElementById("taskInput");
    const addButton = document.getElementById("addTaskBtn");

    if (!input || !addButton) return;

    function addTask() {
        const text = input.value.trim();

        if (!text) {
            input.focus();
            return;
        }

        const tasks = getTasks();

        tasks.push({
            id: Date.now(),
            text,
            completed: false
        });

        saveTasks(tasks);
        input.value = "";
        renderTasks();
    }

    addButton.addEventListener("click", addTask);

    input.addEventListener("keydown", event => {
        if (event.key === "Enter") addTask();
    });

    renderTasks();
}
