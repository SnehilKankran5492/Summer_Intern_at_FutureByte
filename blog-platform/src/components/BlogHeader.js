import Link from 'next/link';
import styles from './BlogHeader.module.css';

export default function BlogHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            📝 Dev Blog
          </Link>
          <p className={styles.tagline}>Thoughts on web development and technology</p>
        </div>
        
        <nav className={styles.nav}>
          <Link href="/">Home</Link>
          <Link href="/blog">All Posts</Link>
          <Link href="/blog/search">Search</Link>
          <Link href="/admin">Admin</Link>
        </nav>
      </div>
    </header>
  );
}
