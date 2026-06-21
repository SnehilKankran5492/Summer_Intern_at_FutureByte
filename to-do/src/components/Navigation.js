'use client';

import Link from 'next/link';
import styles from './Navigation.module.css';

export default function Navigation() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          ✓ TaskFlow
        </Link>
        <ul className={styles.links}>
          <li>
            <Link href="/">Dashboard</Link>
          </li>
          <li>
            <Link href="/tasks">All Tasks</Link>
          </li>
          <li>
            <Link href="/tasks/new" className={styles.ctaButton}>
              + New Task
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
