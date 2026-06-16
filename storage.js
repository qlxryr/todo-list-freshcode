const TodoStorage = (() => {
  const STORAGE_KEY = "freshcode_todo_tasks";

  function getTasks() {
    try {
      const savedTasks = localStorage.getItem(STORAGE_KEY);
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error("Помилка читання localStorage:", error);
      return [];
    }
  }

  function saveTasks(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }

  return {
    getTasks,
    saveTasks
  };
})();
