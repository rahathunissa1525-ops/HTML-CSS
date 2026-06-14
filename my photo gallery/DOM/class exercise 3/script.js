//alert("JS WORKING");
//console.log("JS is working");
console.log("taskList");
// step-1
const taskInput = document.querySelector(".text");
const addBtn = document.querySelector(".btn");
const taskList = document.querySelector(".taskList");
//filterBtns.forEach(...)
const filterBtn = document.querySelectorAll(".filterBtn");

// step-2 Create Your Data Array
let tasks = [];
let currentFilter = "all";

// step-3 Add Task (Button Click) 
addBtn.addEventListener("click", addTask);
function addTask() {
    const text = taskInput.Value.trim();
    if (text === "") return;
    tasks.push({
        id:Date.now(),
        text: text,
        completed: false
    });
    taskInput.value = "";
    showTasks();
}

// step-4 Show Tasks (CORE FUNCTION)
function showTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
      filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === "completed") {
      filteredTasks = tasks.filter(t => t.completed);
    }

    if (tasks.length === 0) {
        taskList.innerHTML = `<p class="empty">Your list is empty</p>`;
        return;
      }

    filteredTasks.forEach(task => {
      const li = document.createElement("li");

      li.innerHTML = `
        <input type="checkbox" ${task.completed ? "checked" : ""}>
        <span class="${task.completed ? "completed" : ""}">${task.text}</span>
        <button class="delBtn"><i class="fas fa-trash"></button>
      `;

      li.querySelector("input").addEventListener("change", () => {
        toggleTask(task.id);
      });

      li.querySelector(".delBtn").addEventListener("click", () => {
        deleteTask(task.id);
      });

      taskList.appendChild(li);
    });
  }


// step-5 Toggle Task
function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id ?{ ...task, completed: !task.complete } :task  
    );
    showTasks();
}

// step-6 Delete Task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    showTasks();
}

// step-7 Filter Buttons (Your HTML Already Has Them)
if (filterBtns) {
filterBtn.forEach(btn => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
  
      // UI active class
      filterBtn.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
  
      showTasks();
    });
  });
}

  // step-8 Enter Key Support
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  });