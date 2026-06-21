import BlogHeader from '@/components/BlogHeader';
import BlogCard from '@/components/BlogCard';
import { getAllPosts } from '@/lib/blog';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'Blog | Dev Blog',
  description: 'Read articles about web development, React, Next.js, and modern JavaScript.',
  openGraph: {
    title: 'Blog | Dev Blog',
    description: 'Read articles about web development, React, Next.js, and modern JavaScript.',
    type: 'website',
    url: 'https://blog.example.com/blog',
  },
};

export const revalidate = 3600; // ISR: revalidate every hour

export default async function BlogListingPage() {
  const posts = await getAllPosts();

  return (
    <>
      <BlogHeader />
      <main className={styles.main}>
        <div className={styles.container}>
          <section className={styles.heroSection}>
            <h1>All Blog Posts</h1>
            <p>Explore articles on web development, frontend technologies, and best practices.</p>
          </section>

          <div className={styles.sidebar}>
            <aside className={styles.filtersSidebar}>
              <h3>Quick Links</h3>
              <ul>
                <li>
                  <Link href="/blog">All Posts</Link>
                </li>
                <li>
                  <Link href="/blog/search">Search Posts</Link>
                </li>
              </ul>
            </aside>

            <section className={styles.postsSection}>
              {posts.length === 0 ? (
                <p className={styles.noPosts}>No blog posts found.</p>
              ) : (
                <div className={styles.posts}>
                  {posts.map(post => (
                    <BlogCard key={post.slug} post={post} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
