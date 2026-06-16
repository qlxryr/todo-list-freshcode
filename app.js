document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("todo-form");
  const input = document.getElementById("todo-input");
  const list = document.getElementById("todo-list");
  const errorMessage = document.getElementById("error-message");
  const taskCounter = document.getElementById("task-counter");
  const clearCompletedButton = document.getElementById("clear-completed");
  const filterButtons = document.querySelectorAll(".filter-btn");

  let tasks = TodoStorage.getTasks();
  let currentFilter = "all";

  function saveAndRender() {
    TodoStorage.saveTasks(tasks);
    renderTasks();
  }

  function addTask(text) {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    };

    tasks.push(newTask);
    saveAndRender();
  }

  function toggleTask(id) {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );

    saveAndRender();
  }

  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveAndRender();
  }

  function clearCompletedTasks() {
    tasks = tasks.filter((task) => !task.completed);
    saveAndRender();
  }

  function getFilteredTasks() {
    if (currentFilter === "active") {
      return tasks.filter((task) => !task.completed);
    }

    if (currentFilter === "completed") {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }

  function updateCounter() {
    const activeCount = tasks.filter((task) => !task.completed).length;
    const word = activeCount === 1 ? "завдання" : "завдань";
    taskCounter.textContent = `${activeCount} активних ${word}`;
  }

  function renderTasks() {
    list.innerHTML = "";

    const filteredTasks = getFilteredTasks();

    if (filteredTasks.length === 0) {
      const emptyState = document.createElement("li");
      emptyState.className = "empty-state";
      emptyState.textContent = "Список порожній. Додайте перше завдання.";
      list.appendChild(emptyState);
      updateCounter();
      return;
    }

    filteredTasks.forEach((task) => {
      const item = document.createElement("li");
      item.className = task.completed ? "todo-item completed" : "todo-item";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.completed;
      checkbox.addEventListener("change", () => toggleTask(task.id));

      const text = document.createElement("span");
      text.className = "todo-text";
      text.textContent = task.text;

      const deleteButton = document.createElement("button");
      deleteButton.className = "delete-btn";
      deleteButton.textContent = "Видалити";
      deleteButton.addEventListener("click", () => deleteTask(task.id));

      item.appendChild(checkbox);
      item.appendChild(text);
      item.appendChild(deleteButton);

      list.appendChild(item);
    });

    updateCounter();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const text = input.value.trim();

    if (!text) {
      errorMessage.textContent = "Введіть текст завдання.";
      return;
    }

    errorMessage.textContent = "";
    addTask(text);
    input.value = "";
    input.focus();
  });

  clearCompletedButton.addEventListener("click", clearCompletedTasks);

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      currentFilter = button.dataset.filter;

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      renderTasks();
    });
  });

  renderTasks();
});
