import { useState, useEffect } from 'react';
import TaskItem from './TaskItem';
import styles from '../styles/TaskManager.module.css';

export default function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  // Load tasks from localStorage on mount (client-side only)
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    if (tasks.length > 0 || localStorage.getItem('tasks')) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  // Add a new task
  const handleAddTask = () => {
    if (inputValue.trim() === '') return;
    
    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false
    };
    
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  // Toggle task completion
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Delete a task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Clear completed tasks
  const handleClearCompleted = () => {
    setTasks(tasks.filter(task => !task.completed));
  };

  // Filter tasks
  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();
  const activeTasksCount = tasks.filter(task => !task.completed).length;

  return (
    <div className={styles.container}>
      <header>
        <h1>📝 Task Manager</h1>
        <p className={styles.subtitle}>Next.js Version</p>
      </header>
      
      <div className={styles.taskForm}>
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
          placeholder="Add a new task..."
          className={styles.taskInput}
        />
        <button onClick={handleAddTask} className={`${styles.btn} ${styles.btnPrimary}`}>
          Add Task
        </button>
      </div>
      
      <div className={styles.filterButtons}>
        <button
          className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          className={`${styles.filterBtn} ${filter === 'active' ? styles.active : ''}`}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          className={`${styles.filterBtn} ${filter === 'completed' ? styles.active : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>
      
      <ul className={styles.taskList}>
        {filteredTasks.length === 0 ? (
          <li className={styles.emptyState}>
            <p>📭</p>
            <p>No tasks {filter !== 'all' ? `(${filter})` : ''}</p>
          </li>
        ) : (
          filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))
        )}
      </ul>
      
      <div className={styles.taskStats}>
        <span>{activeTasksCount} task{activeTasksCount !== 1 ? 's' : ''} remaining</span>
        <button onClick={handleClearCompleted} className={`${styles.btn} ${styles.btnSecondary}`}>
          Clear Completed
        </button>
      </div>
    </div>
  );
}

