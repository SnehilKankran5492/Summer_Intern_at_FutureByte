import BlogHeader from '@/components/BlogHeader';
import BlogCard from '@/components/BlogCard';
import { getPostsByTag, getAllTags } from '@/lib/blog';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

export const revalidate = 3600; // ISR: revalidate every hour

export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map(tag => ({ tag }));
}

export async function generateMetadata({ params }) {
  const { tag } = await params;
  return {
    title: `Posts tagged "${tag}" | Dev Blog`,
    description: `Read all blog posts tagged with ${tag}`,
  };
}

export default async function TagPage({ params }) {
  const { tag } = await params;
  const posts = await getPostsByTag(tag);

  if (posts.length === 0) {
    notFound();
  }

  return (
    <>
      <BlogHeader />
      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.header}>
            <h1>Posts tagged: <span className={styles.tag}>#{tag}</span></h1>
            <p className={styles.count}>{posts.length} post{posts.length !== 1 ? 's' : ''}</p>
          </div>

          <div className={styles.posts}>
            {posts.map(post => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>

          <div className={styles.footer}>
            <Link href="/blog" className={styles.backLink}>
              ← Back to all posts
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
