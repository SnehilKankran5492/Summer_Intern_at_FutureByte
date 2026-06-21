'use client';

import Navigation from '@/components/Navigation';
import TaskForm from '@/components/TaskForm';
import styles from './new.module.css';

export default function NewTaskPage() {
  return (
    <>
      <Navigation />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1>Create New Task</h1>
            <p>Add a new task to your list</p>
          </div>
          <TaskForm />
        </div>
      </main>
    </>
  );
}
