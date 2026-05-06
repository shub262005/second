let taskData = JSON.parse(localStorage.getItem("tasks")) || [
  {
    id: 1,
    taskText: "what ever",
    completed: false,
  },
  {
    id: 2,
    taskText: "do homework",
    completed: false,
  },
];

const inputField = document.getElementById("input-field");
const addBtn = document.getElementById("add-btn");
const taskContainer = document.querySelector(".tasks-container");

// 🔹 Save to localStorage
function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(taskData));
}

// 🔹 Render tasks
function renderTask() {
  taskContainer.innerHTML = "";

  taskData.forEach((task) => {
    const taskDiv = document.createElement("div");
    taskDiv.classList.add("task");

    const p = document.createElement("p");
    p.textContent = task.taskText;

    if (task.completed) {
      p.classList.add("completed");
    }

    const delBtn = document.createElement("button");
    delBtn.textContent = "delete";

    const markBtn = document.createElement("button");
    markBtn.textContent = "mark-up";

    // 🔸 Delete
    delBtn.addEventListener("click", () => {
      taskDiv.classList.add("removing");

      setTimeout(() => {
        taskData = taskData.filter((t) => t.id !== task.id);
        saveToLocalStorage();
        renderTask();
      }, 300);
    });

    // 🔸 Mark complete
    markBtn.addEventListener("click", () => {
      task.completed = !task.completed;
      saveToLocalStorage();
      renderTask();
    });

    taskDiv.appendChild(p);
    taskDiv.appendChild(delBtn);
    taskDiv.appendChild(markBtn);

    taskContainer.appendChild(taskDiv);
  });
}

// 🔹 Add task
function addTask() {
  const data = inputField.value;

  if (data.trim() === "") return;

  const newTask = {
    id: Date.now(),
    taskText: data,
    completed: false,
  };

  taskData.push(newTask);

  inputField.value = "";

  saveToLocalStorage();
  renderTask();
}

// 🔹 Button click
addBtn.addEventListener("click", addTask);

// 🔹 Enter key support
inputField.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// 🔹 Initial render
renderTask();