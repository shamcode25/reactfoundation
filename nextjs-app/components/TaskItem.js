import styles from '../styles/TaskItem.module.css';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`${styles.taskItem} ${task.completed ? styles.completed : ''}`}>
      <input
        type="checkbox"
        className={styles.taskCheckbox}
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <span className={styles.taskText}>{task.text}</span>
      <button className={styles.taskDelete} onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  );
}

