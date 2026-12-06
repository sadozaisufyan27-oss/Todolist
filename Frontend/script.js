
const API_URL = "http://localhost:5000/api/todos";

const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const pendingTasks = document.getElementById("pendingTasks");
const completedTasks = document.getElementById("completedTasks");

const clearCompleted = document.getElementById("clearCompleted");

let tasks = [];
let currentFilter = "all";

// Load Tasks
async function getTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to load tasks");
        }

        tasks = await response.json();

        updateDashboard();
        displayTasks();

    } catch (error) {
        taskList.innerHTML = `
            <tr>
                <td colspan="7">Unable to connect to backend.</td>
            </tr>
        `;
        console.error(error);
    }
}

// Add New Task
taskForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const taskData = {
        title: document.getElementById("taskTitle").value.trim(),
        category: document.getElementById("category").value,
        dueDate: document.getElementById("dueDate").value,
        priority: document.getElementById("priority").value
    };

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(taskData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Could not add task");
        }

        taskForm.reset();
        await getTasks();

    } catch (error) {
        alert(error.message);
    }
});

// Display Tasks
function displayTasks() {
    let filteredTasks = tasks;

    if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => task.status === "Pending");
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.status === "Completed");
    }

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `
            <tr>
                <td colspan="7">No tasks found.</td>
            </tr>
        `;
        return;
    }

    taskList.innerHTML = filteredTasks.map((task, index) => {

        const formattedDate = new Date(task.dueDate)
            .toLocaleDateString("en-GB", {
                timeZone: "UTC"
            });

        return `
            <tr>
                <td>${index + 1}</td>

                <td>${escapeHTML(task.title)}</td>

                <td>${escapeHTML(task.category)}</td>

                <td>${formattedDate}</td>

                <td>
                    <span class="priority ${task.priority.toLowerCase()}">
                        ${task.priority}
                    </span>
                </td>

                <td>
                    <span class="status ${task.status.toLowerCase()}">
                        ${task.status}
                    </span>
                </td>

                <td>
                    <button class="edit-btn" onclick="editTask('${task._id}')">
                        Edit
                    </button>

                    <button class="delete-btn" onclick="deleteTask('${task._id}')">
                        Delete
                    </button>

                    ${task.status === "Pending" ? `
                        <button class="complete-btn" onclick="completeTask('${task._id}')">
                            Done
                        </button>
                    ` : ""}
                </td>
            </tr>
        `;
    }).join("");
}

// Escape HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Dashboard
function updateDashboard() {
    totalTasks.textContent = tasks.length;

    pendingTasks.textContent = tasks.filter(
        task => task.status === "Pending"
    ).length;

    completedTasks.textContent = tasks.filter(
        task => task.status === "Completed"
    ).length;
}

// Filter Tasks
document.querySelectorAll(".nav-btn").forEach(button => {
    button.addEventListener("click", function() {

        document.querySelectorAll(".nav-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        currentFilter = this.dataset.filter;
        displayTasks();
    });
});

// Edit Task
async function editTask(id) {
    const task = tasks.find(item => item._id === id);

    if (!task) return;

    const title = prompt("Enter task name:", task.title);
    if (title === null) return;

    const category = prompt(
        "Category: Work, Study, Health, Personal",
        task.category
    );
    if (category === null) return;

    const dueDate = prompt(
        "Due Date (YYYY-MM-DD):",
        new Date(task.dueDate).toISOString().slice(0, 10)
    );
    if (dueDate === null) return;

    const priority = prompt(
        "Priority: High, Medium, Low",
        task.priority
    );
    if (priority === null) return;

    const validCategories = ["Work", "Study", "Health", "Personal"];
    const validPriorities = ["High", "Medium", "Low"];

    if (!title.trim()) {
        alert("Task title is required.");
        return;
    }

    if (!validCategories.includes(category.trim())) {
        alert("Invalid category.");
        return;
    }

    if (!validPriorities.includes(priority.trim())) {
        alert("Invalid priority.");
        return;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(dueDate) ||
        Number.isNaN(Date.parse(dueDate))) {
        alert("Enter a valid date.");
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: title.trim(),
                category: category.trim(),
                dueDate,
                priority: priority.trim()
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to update task");
        }

        await getTasks();

    } catch (error) {
        alert(error.message);
    }
}

// Delete Task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to delete task");
        }

        await getTasks();

    } catch (error) {
        alert(error.message);
    }
}

// Complete Task
async function completeTask(id) {
    try {
        const response = await fetch(`${API_URL}/${id}/complete`, {
            method: "PATCH"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to complete task");
        }

        await getTasks();

    } catch (error) {
        alert(error.message);
    }
}

// Clear Completed Tasks
clearCompleted.addEventListener("click", async function() {

    const hasCompleted = tasks.some(
        task => task.status === "Completed"
    );

    if (!hasCompleted) {
        alert("There are no completed tasks.");
        return;
    }

    if (!confirm("Delete all completed tasks?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/completed/clear`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to clear tasks");
        }

        await getTasks();

    } catch (error) {
        alert(error.message);
    }
});

// Start Application
getTasks();
