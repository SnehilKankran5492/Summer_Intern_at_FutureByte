import BlogHeader from '@/components/BlogHeader';
import BlogCard from '@/components/BlogCard';
import { getAllPosts } from '@/lib/blog';
import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'Dev Blog | Web Development Articles',
  description: 'Exploring web development, React, Next.js, and modern JavaScript with practical examples and best practices.',
  openGraph: {
    title: 'Dev Blog | Web Development Articles',
    description: 'Exploring web development, React, Next.js, and modern JavaScript with practical examples and best practices.',
    type: 'website',
    url: 'https://blog.example.com',
  },
};

export const revalidate = 3600; // ISR: revalidate every hour

export default async function Home() {
  const posts = await getAllPosts();
  const featuredPosts = posts.filter(p => p.featured).slice(0, 3);
  const recentPosts = posts.slice(0, 5);

  return (
    <>
      <BlogHeader />
      <main className={styles.main}>
        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContent}>
            <h1>Welcome to Dev Blog</h1>
            <p>
              Dive deep into web development, frontend technologies, and modern JavaScript.
              Learn best practices from experienced developers.
            </p>
            <div className={styles.heroButtons}>
              <Link href="/blog" className={styles.primaryBtn}>
                Read All Posts
              </Link>
              <Link href="/blog/search" className={styles.secondaryBtn}>
                Search Posts
              </Link>
            </div>
          </div>
        </section>

        <div className={styles.container}>
          {/* Featured Posts */}
          {featuredPosts.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.sectionTitle}>✨ Featured Posts</h2>
              <div className={styles.postsGrid}>
                {featuredPosts.map(post => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            </section>
          )}

          {/* Recent Posts */}
          <section className={styles.section}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>📚 Recent Posts</h2>
              <Link href="/blog" className={styles.viewAllLink}>
                View All →
              </Link>
            </div>
            <div className={styles.posts}>
              {recentPosts.map(post => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className={styles.ctaSection}>
            <h2>Start Your Learning Journey</h2>
            <p>Explore our collection of articles on web development, best practices, and modern technologies.</p>
            <Link href="/blog" className={styles.ctaButton}>
              Explore the Blog
            </Link>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>&copy; 2026 Dev Blog. All rights reserved.</p>
          <p>Sharing knowledge about web development and modern JavaScript.</p>
        </div>
      </footer>
    </>
  );
}
