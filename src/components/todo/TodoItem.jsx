import React from "react";
import styles from "./Todo.module.css";

const TodoItem = ({ todo, handleToggleTodo, handleRemoveTask }) => {
  return (
    <div className={styles.items}>
      <input
        type="checkbox"
        className={styles.check}
        checked={todo.isChecked}
        onChange={() => handleToggleTodo(todo.id)}
      />

      <h3>
        {todo.id}. {todo.task}
      </h3>
      <button onClick={() => handleRemoveTask(todo.id)} aria-label="remove" />
    </div>
  );
};

export default TodoItem;
