let tasks = [];

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const description = taskInput.value.trim();
  if (!description) return;

  tasks.push({ description, completed: false });
  taskInput.value = "";
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

function renderTasks() {
  taskList.innerHTML = "";

  const sortedTasks = [
    ...tasks.filter(t => !t.completed),
    ...tasks.filter(t => t.completed)
  ];

  sortedTasks.forEach((task, i) => {
    const li = document.createElement("li");
    li.className = "flex justify-between items-center bg-gray-50 px-3 py-2 rounded-lg shadow-sm";

    const span = document.createElement("span");
    span.textContent = task.description;
    span.className = task.completed 
      ? "line-through text-gray-400 cursor-pointer" 
      : "cursor-pointer";
    span.addEventListener("click", () => toggleTask(tasks.indexOf(task)));

    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.className = "text-red-500 hover:text-red-700";
    delBtn.addEventListener("click", () => deleteTask(tasks.indexOf(task)));

    li.appendChild(span);
    li.appendChild(delBtn);
    taskList.appendChild(li);
  });
}
