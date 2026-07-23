import React, { useState } from "react";
import styles from "./Todo.module.css";

import useTodo from "./useTodo";
import { todoBase } from "./todoBase";
import TodoItem from "./TodoItem";

import AddTasks from "./add-tasks/AddTask";

const Todo = () => {
  const {
    inputValue,

    tasks,

    handleChange,
    handleAddTask,
    addTask,
    handleToggleTodo,
    handleRemoveTask,
  } = useTodo({ todoBase });

  return (
    <div className={styles.todo}>
      <h1>Task notes</h1>

      {tasks.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          handleToggleTodo={handleToggleTodo}
          handleRemoveTask={handleRemoveTask}
        />
      ))}

      <AddTasks
        inputValue={inputValue}
        handleChange={handleChange}
        handleAddTask={handleAddTask}
        addTask={addTask}
      />
    </div>
  );
};

export default Todo;

// const addTask = (task: Task) => {};          // бизнес-логика
// const removeTask = (id: string) => {};
// const toggleTask = (id: string) => {};

// const handleAddTask = () => {};             // обработчик UI
// const handleRemoveTask = () => {};
// const handleToggleTask = () => {};
