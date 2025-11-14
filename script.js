let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function saveTasks() {
  // TODO: Save the tasks array to localStorage
  // INSTRUCTIONS:
  // 1. Use localStorage.setItem() method
  // 2. First parameter: the string 'tasks' (this is the key name)
  // 3. Second parameter: Convert the tasks array to JSON string using JSON.stringify(tasks)
  // EXAMPLE: localStorage.setItem('key', JSON.stringify(data));
  // ADD YOUR CODE BELOW THIS LINE
  // code here
  // ADD YOUR CODE ABOVE THIS LINE
}

function renderTasks() {
  taskList.innerHTML = "";

  if (tasks.length === 0) {
    taskList.innerHTML =
      '<div class="empty-state">No tasks yet. Add one to get started!</div>';
    return;
  }

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;

    li.innerHTML = `
            <div class="checkbox ${
              task.completed ? "checked" : ""
            }" data-index="${index}"></div>
            <span class="task-text">${task.text}</span>
            <input type="text" class="edit-input" value="${task.text}">
            <div class="task-actions">
                <button class="edit-btn" data-index="${index}">Edit</button>
                <button class="save-btn" data-index="${index}">Save</button>
                <button class="cancel-btn" data-index="${index}">Cancel</button>
                <button class="delete-btn" data-index="${index}">Delete</button>
            </div>
        `;

    taskList.appendChild(li);
  });
}

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  // TODO: Create a new task object and add it to the tasks array
  // INSTRUCTIONS:
  // 1. Use tasks.push() to add a new object to the array
  // 2. The object should have two properties:
  //    - text: should equal the 'text' variable (the task description)
  //    - completed: should be set to false (new tasks are not completed)
  // EXAMPLE: array.push({ property1: value1, property2: value2 });

  // ADD YOUR CODE BELOW THIS LINE
  tasks.push({
    // code here
  });
  // ADD YOUR CODE ABOVE THIS LINE

  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function startEdit(index) {
  const taskItem = taskList.children[index];
  const taskText = taskItem.querySelector(".task-text");
  const editInput = taskItem.querySelector(".edit-input");
  const editBtn = taskItem.querySelector(".edit-btn");
  const saveBtn = taskItem.querySelector(".save-btn");
  const cancelBtn = taskItem.querySelector(".cancel-btn");
  const deleteBtn = taskItem.querySelector(".delete-btn");

  taskText.classList.add("editing");
  editInput.classList.add("active");
  editBtn.style.display = "none";
  saveBtn.classList.add("active");
  cancelBtn.classList.add("active");
  deleteBtn.style.display = "none";
  editInput.focus();
}

function saveEdit(index) {
  // TODO: Get the edited task text from the input field
  // INSTRUCTIONS:
  // 1. Get the task item element: const taskItem = taskList.children[index];
  // 2. Get the edit input element: const editInput = taskItem.querySelector('.edit-input');
  // 3. Get the trimmed value from input: const newText = editInput.value.trim();
  // HINT: Use querySelector() to find elements and .value to get input text

  // ADD YOUR CODE BELOW THIS LINE

  // code here

  // ADD YOUR CODE ABOVE THIS LINE

  if (newText === "") return;

  tasks[index].text = newText;
  saveTasks();
  renderTasks();
}

function cancelEdit(index) {
  renderTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

taskList.addEventListener("click", (e) => {
  const index = parseInt(e.target.dataset.index);

  if (e.target.classList.contains("checkbox")) {
    // TODO: Toggle the task completion status
    // INSTRUCTIONS: Call the toggleTask() function and pass 'index' as the parameter
    // EXAMPLE: functionName(parameter);
    // ADD YOUR CODE BELOW THIS LINE
    // ADD YOUR CODE ABOVE THIS LINE
  } else if (e.target.classList.contains("delete-btn")) {
    // TODO: Delete the task
    // INSTRUCTIONS: Call the deleteTask() function and pass 'index' as the parameter
    // ADD YOUR CODE BELOW THIS LINE
    // ADD YOUR CODE ABOVE THIS LINE
  } else if (e.target.classList.contains("edit-btn")) {
    // TODO: Start editing the task
    // INSTRUCTIONS: Call the startEdit() function and pass 'index' as the parameter
    // ADD YOUR CODE BELOW THIS LINE
    // ADD YOUR CODE ABOVE THIS LINE
  } else if (e.target.classList.contains("save-btn")) {
    // TODO: Save the edited task
    // INSTRUCTIONS: Call the saveEdit() function and pass 'index' as the parameter
    // ADD YOUR CODE BELOW THIS LINE
    // ADD YOUR CODE ABOVE THIS LINE
  } else if (e.target.classList.contains("cancel-btn")) {
    // TODO: Cancel editing the task
    // INSTRUCTIONS: Call the cancelEdit() function and pass 'index' as the parameter
    // ADD YOUR CODE BELOW THIS LINE
    // ADD YOUR CODE ABOVE THIS LINE
  }
});

taskList.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && e.target.classList.contains("edit-input")) {
    const index = parseInt(
      e.target.parentElement.querySelector(".save-btn").dataset.index
    );
    // TODO: Save the edit when Enter key is pressed
    // INSTRUCTIONS: Call the saveEdit() function and pass 'index' as the parameter

    // ADD YOUR CODE BELOW THIS LINE
    // code here
    // ADD YOUR CODE ABOVE THIS LINE
  }
});

renderTasks();
