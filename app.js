// =============================
// Referencias al DOM
// =============================
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const searchInput = document.getElementById("search-input");

// =============================
// Estado global
// =============================
let tasks = [];

// =============================
// Guardar en LocalStorage
// =============================
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// =============================
// Crear y renderizar una tarea
// =============================
function renderTask(task) {
  const li = document.createElement("li");
  li.setAttribute("data-id", task.id);

  const span = document.createElement("span");
  span.textContent = task.text;

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Eliminar";

  // Evento eliminar
  deleteBtn.addEventListener("click", () => {
    tasks = tasks.filter(t => t.id !== task.id);
    saveTasks();
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}

// =============================
// Añadir nueva tarea
// =============================
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const taskText = input.value.trim();
  if (!taskText) return;

  const newTask = {
    id: Date.now(),
    text: taskText
  };

  tasks.push(newTask);
  saveTasks();
  renderTask(newTask);

  input.value = "";
});

// =============================
// Cargar tareas al iniciar
// =============================
document.addEventListener("DOMContentLoaded", () => {
  const storedTasks = localStorage.getItem("tasks");

  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
    tasks.forEach(task => renderTask(task));
  }
});

// =============================
// Filtro de búsqueda (BONUS)
// =============================
if (searchInput) {
  searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();
    const listItems = taskList.querySelectorAll("li");

    listItems.forEach(li => {
      const text = li.querySelector("span").textContent.toLowerCase();
      li.style.display = text.includes(searchText) ? "flex" : "none";
    });
  });
}