'use client';

import { useTaskContext } from '@/context/TaskContext';
import Navigation from '@/components/Navigation';
import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  const { tasks, getStats } = useTaskContext();
  const stats = getStats();

  const completedPercentage = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <>
      <Navigation />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1>Dashboard</h1>
            <p>Manage your tasks efficiently</p>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>{stats.total}</div>
              <div className={styles.statLabel}>Total Tasks</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>{stats.completed}</div>
              <div className={styles.statLabel}>Completed</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>{stats.pending}</div>
              <div className={styles.statLabel}>Pending</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>{completedPercentage}%</div>
              <div className={styles.statLabel}>Progress</div>
            </div>
          </div>

          <div className={styles.progressSection}>
            <h2>Overall Progress</h2>
            <div className={styles.progressBar}>
              <div 
                className={styles.progressFill}
                style={{ width: `${completedPercentage}%` }}
              ></div>
            </div>
            <p className={styles.progressText}>
              {stats.completed} of {stats.total} tasks completed
            </p>
          </div>

          <div className={styles.actionSection}>
            <h2>Quick Actions</h2>
            <div className={styles.buttonGroup}>
              <Link href="/tasks" className={styles.actionBtn}>
                View All Tasks
              </Link>
              <Link href="/tasks/new" className={styles.actionBtn + ' ' + styles.primary}>
                Create New Task
              </Link>
            </div>
          </div>

          {tasks.length === 0 && (
            <div className={styles.emptyState}>
              <div className={styles.emptyIcon}>📝</div>
              <h3>No tasks yet</h3>
              <p>Start by creating your first task</p>
              <Link href="/tasks/new" className={styles.ctaButton}>
                Create Task
              </Link>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
