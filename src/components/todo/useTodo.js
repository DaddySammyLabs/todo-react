import { useEffect, useState } from "react";

const useTodo = ({ todoBase }) => {
  const [inputValue, setInputValue] = useState("");

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");

    if (saved) {
      return JSON.parse(saved);
    }
    return todoBase;
  });

  // сохраняем при каждом изменении
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add tasks
  const addTask = () => {
    if (!inputValue.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        task: inputValue,
        isChecked: false,
      },
    ]);

    setInputValue("");
  };

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const handleAddTask = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  // isChecked-toggle
  // бизнес-логика
  const toggleTodo = (id) => {
    setTasks((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              isChecked: !todo.isChecked,
            }
          : todo,
      ),
    );
  };

  // UI обработчик
  const handleToggleTodo = (id) => {
    toggleTodo(id);
  };

  // Delete task
  const removeTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleRemoveTask = (id) => {
    removeTask(id);
  };

  return {
    inputValue,
    tasks,

    handleChange,
    handleAddTask,
    addTask,

    handleToggleTodo,
    handleRemoveTask,
  };
};

export default useTodo;
