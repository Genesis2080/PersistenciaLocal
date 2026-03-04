const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const searchInput = document.getElementById("search-input");
const counter = document.getElementById("task-counter");

let tasks = [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
  const pending = tasks.filter(t => !t.completed).length;
  counter.textContent = `${pending} tarea${pending !== 1 ? "s" : ""} pendiente${pending !== 1 ? "s" : ""}`;
}

function renderTask(task) {
  const li = document.createElement("li");
  if (task.completed) li.classList.add("completed");

  const left = document.createElement("div");
  left.classList.add("task-left");

  const checkbox = document.createElement("div");
  checkbox.classList.add("checkbox");

  checkbox.addEventListener("click", () => {
    task.completed = !task.completed;
    li.classList.toggle("completed");
    saveTasks();
    updateCounter();
  });

  const span = document.createElement("span");
  span.textContent = task.text;

  left.appendChild(checkbox);
  left.appendChild(span);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✕";
  deleteBtn.classList.add("delete-btn");

  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter(t => t.id !== task.id);
    li.remove();
    saveTasks();
    updateCounter();
  });

  li.appendChild(left);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const taskText = input.value.trim();
  if (!taskText) return;

  const newTask = {
    id: Date.now(),
    text: taskText,
    completed: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTask(newTask);
  updateCounter();

  input.value = "";
});

document.addEventListener("DOMContentLoaded", () => {
  const stored = localStorage.getItem("tasks");

  if (stored) {
    tasks = JSON.parse(stored);
    tasks.forEach(renderTask);
  }

  updateCounter();
});

searchInput.addEventListener("input", () => {
  const searchText = searchInput.value.toLowerCase();
  const listItems = taskList.querySelectorAll("li");

  listItems.forEach(li => {
    const text = li.querySelector("span").textContent.toLowerCase();
    li.style.display = text.includes(searchText) ? "flex" : "none";
  });
});