'use client';

import { useTaskContext } from '@/context/TaskContext';
import Navigation from '@/components/Navigation';
import TaskCard from '@/components/TaskCard';
import Link from 'next/link';
import styles from './tasks.module.css';
import { useState } from 'react';

export default function TasksPage() {
  const { tasks } = useTaskContext();
  const [filter, setFilter] = useState('all');

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true;
  });

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <>
      <Navigation />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1>All Tasks</h1>
            <Link href="/tasks/new" className={styles.newTaskBtn}>
              + New Task
            </Link>
          </div>

          <div className={styles.filterBar}>
            <button 
              className={`${styles.filterBtn} ${filter === 'all' ? styles.active : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({tasks.length})
            </button>
            <button 
              className={`${styles.filterBtn} ${filter === 'pending' ? styles.active : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending ({tasks.filter(t => !t.completed).length})
            </button>
            <button 
              className={`${styles.filterBtn} ${filter === 'completed' ? styles.active : ''}`}
              onClick={() => setFilter('completed')}
            >
              Completed ({tasks.filter(t => t.completed).length})
            </button>
          </div>

          {sortedTasks.length === 0 ? (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>
                {filter === 'completed' ? '✨' : filter === 'pending' ? '📋' : '📝'}
              </div>
              <h3>
                {filter === 'all' && 'No tasks found'}
                {filter === 'pending' && 'All caught up!'}
                {filter === 'completed' && 'No completed tasks yet'}
              </h3>
              <p>
                {filter === 'all' && 'Create a new task to get started'}
                {filter === 'pending' && 'Great work, keep it up!'}
                {filter === 'completed' && 'Complete some tasks to see them here'}
              </p>
              {filter === 'all' && (
                <Link href="/tasks/new" className={styles.ctaButton}>
                  Create Task
                </Link>
              )}
            </div>
          ) : (
            <div className={styles.tasksList}>
              {sortedTasks.map(task => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
