'use client';

import Link from 'next/link';
import { useTaskContext } from '@/context/TaskContext';
import styles from './TaskCard.module.css';

export default function TaskCard({ task }) {
  const { toggleTaskComplete, deleteTask } = useTaskContext();

  const priorityClass = {
    high: styles.priorityHigh,
    medium: styles.priorityMedium,
    low: styles.priorityLow,
  }[task.priority] || styles.priorityMedium;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className={`${styles.card} ${task.completed ? styles.completed : ''}`}>
      <div className={styles.content}>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTaskComplete(task.id)}
          className={styles.checkbox}
        />
        <div className={styles.info}>
          <h3 className={styles.title}>{task.title}</h3>
          {task.description && (
            <p className={styles.description}>{task.description}</p>
          )}
          <div className={styles.meta}>
            <span className={`${styles.priority} ${priorityClass}`}>
              {task.priority}
            </span>
            {task.dueDate && (
              <span className={styles.dueDate}>
                Due: {formatDate(task.dueDate)}
              </span>
            )}
          </div>
        </div>
      </div>
      <div className={styles.actions}>
        <Link href={`/tasks/${task.id}`} className={styles.viewBtn}>
          View
        </Link>
        <button
          className={styles.deleteBtn}
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
