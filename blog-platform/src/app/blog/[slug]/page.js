import BlogHeader from '@/components/BlogHeader';
import Comments from '@/components/Comments';
import { getPostBySlug, getSlugsForStaticGeneration } from '@/lib/blog';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import styles from './page.module.css';

export const revalidate = 3600; // ISR: revalidate every hour

export async function generateStaticParams() {
  const slugs = getSlugsForStaticGeneration();
  return slugs;
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Post Not Found',
    };
  }

  return {
    title: `${post.title} | Dev Blog`,
    description: post.excerpt,
    authors: [{ name: post.author }],
    keywords: post.tags?.join(', '),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <BlogHeader />
      <main className={styles.main}>
        <article className={styles.container}>
          <header className={styles.header}>
            <h1>{post.title}</h1>
            
            <div className={styles.meta}>
              <span>By {post.author}</span>
              <span>•</span>
              <time dateTime={post.publishedAt}>
                {new Date(post.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </time>
              <span>•</span>
              <span>{post.readingTime}</span>
            </div>

            <div className={styles.tags}>
              {post.tags?.map(tag => (
                <Link key={tag} href={`/blog/tag/${tag}`} className={styles.tag}>
                  #{tag}
                </Link>
              ))}
            </div>
          </header>

          <div className={styles.content} dangerouslySetInnerHTML={{ __html: post.html }} />

          <footer className={styles.footer}>
            <div className={styles.authorInfo}>
              <h3>About the author</h3>
              <p><strong>{post.author}</strong> is a web developer sharing insights about modern web technologies.</p>
            </div>

            <nav className={styles.navigation}>
              <Link href="/blog" className={styles.backLink}>
                ← Back to all posts
              </Link>
            </nav>
          </footer>

          <Comments slug={params.slug} />
        </article>
      </main>
    </>
  );
}
