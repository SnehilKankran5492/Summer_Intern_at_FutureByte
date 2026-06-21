'use client';

import { useTaskContext } from '@/context/TaskContext';
import Navigation from '@/components/Navigation';
import TaskForm from '@/components/TaskForm';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import styles from './taskDetail.module.css';

export default function TaskDetailPage() {
  const params = useParams();
  const { getTask } = useTaskContext();
  const task = getTask(params.id);

  if (!task) {
    return (
      <>
        <Navigation />
        <main className={styles.main}>
          <div className={styles.container}>
            <div className={styles.notFound}>
              <h1>Task Not Found</h1>
              <p>The task you're looking for doesn't exist.</p>
              <Link href="/tasks" className={styles.backLink}>
                Back to Tasks
              </Link>
            </div>
          </div>
        </main>
      </>
    );
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <>
      <Navigation />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <Link href="/tasks" className={styles.backBtn}>
              ← Back to Tasks
            </Link>
            <h1>Edit Task</h1>
          </div>

          <div className={styles.taskInfo}>
            <h2>Task Details</h2>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <label>Status</label>
                <span className={task.completed ? styles.completed : styles.pending}>
                  {task.completed ? '✓ Completed' : '○ Pending'}
                </span>
              </div>
              <div className={styles.infoItem}>
                <label>Priority</label>
                <span className={styles[`priority${task.priority}`]}>
                  {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                </span>
              </div>
              <div className={styles.infoItem}>
                <label>Due Date</label>
                <span>{formatDate(task.dueDate)}</span>
              </div>
              <div className={styles.infoItem}>
                <label>Created</label>
                <span>{formatDate(task.createdAt)}</span>
              </div>
            </div>
          </div>

          <div className={styles.formSection}>
            <h2>Update Task</h2>
            <TaskForm initialTask={task} />
          </div>
        </div>
      </main>
    </>
  );
}
