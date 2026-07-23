import { useState } from "react";

const useTodo = ({ todoBase }) => {
  const [data, setData] = useState("");
  const [tasks, setTasks] = useState(todoBase);

  const handleChange = (e) => {
    setData(e.target.value);
  };

  const handleAddTask = (e) => {
    if (e.key !== "Enter" || !data.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        task: data,
        isChecked: false,
      },
    ]);

    setData("");
  };

  return {
    data,
    setData,
    tasks,
    setTasks,

    handleChange,
    handleAddTask,
  };
};

export default useTodo;
