import { useState } from "react";

const useTodo = ({ todoBase }) => {
  const [inputValue, setInputValue] = useState("");
  const [tasks, setTasks] = useState(todoBase);

  const addTask = () => {
    if (!inputValue.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        // id: Date.now(),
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

  return {
    inputValue,
    tasks,

    handleChange,
    handleAddTask,
    addTask,

    handleToggleTodo,
  };
};

export default useTodo;
