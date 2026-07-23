import styles from "./AddTask.module.css";

const AddTasks = ({ inputValue, handleChange, handleAddTask, addTask }) => {
  return (
    <>
      <div className={styles.add}>
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          onKeyDown={handleAddTask}
          className={styles.addTaskfields}
          placeholder="Add a new task"
        />

        <button onClick={addTask}>Add</button>
      </div>
    </>
  );
};

export default AddTasks;
