import Link from 'next/link';
import styles from './BlogCard.module.css';

export default function BlogCard({ post }) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <Link href={`/blog/${post.slug}`} className={styles.title}>
          {post.title}
        </Link>
        {post.featured && <span className={styles.badge}>Featured</span>}
      </div>
      
      <div className={styles.meta}>
        <span>{post.author}</span>
        <span>•</span>
        <time dateTime={post.publishedAt}>
          {new Date(post.publishedAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          })}
        </time>
        <span>•</span>
        <span>{post.readingTime}</span>
      </div>

      <p className={styles.excerpt}>{post.excerpt}</p>

      <div className={styles.footer}>
        <div className={styles.tags}>
          {post.tags?.map(tag => (
            <Link key={tag} href={`/blog/tag/${tag}`} className={styles.tag}>
              #{tag}
            </Link>
          ))}
        </div>
        <Link href={`/blog/${post.slug}`} className={styles.readMore}>
          Read More →
        </Link>
      </div>
    </article>
  );
}
