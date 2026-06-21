'use client';

import { useState, useEffect } from 'react';
import BlogHeader from '@/components/BlogHeader';
import styles from './page.module.css';

export default function AdminPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    content: '',
    tags: '',
    category: '',
    publishedAt: new Date().toISOString().split('T')[0],
  });
  const [editingSlug, setEditingSlug] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/posts');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('Failed to fetch posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormData({
          title: '',
          author: '',
          content: '',
          tags: '',
          category: '',
          publishedAt: new Date().toISOString().split('T')[0],
        });
        fetchPosts();
        alert('Post created successfully!');
      } else {
        alert('Failed to create post');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      alert('Error creating post');
    }
  };

  const handleDelete = async (slug) => {
    if (!confirm('Are you sure you want to delete this post?')) return;

    try {
      const response = await fetch(`/api/posts?slug=${slug}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        fetchPosts();
        alert('Post deleted successfully!');
      } else {
        alert('Failed to delete post');
      }
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Error deleting post');
    }
  };

  return (
    <>
      <BlogHeader />
      <main className={styles.main}>
        <div className={styles.container}>
          <h1>Admin Panel</h1>

          <div className={styles.content}>
            <section className={styles.formSection}>
              <h2>Create New Post</h2>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formGroup}>
                  <label htmlFor="title">Title *</label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.row}>
                  <div className={styles.formGroup}>
                    <label htmlFor="author">Author *</label>
                    <input
                      type="text"
                      id="author"
                      name="author"
                      value={formData.author}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="publishedAt">Published Date *</label>
                    <input
                      type="date"
                      id="publishedAt"
                      name="publishedAt"
                      value={formData.publishedAt}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.formGroup}>
                    <label htmlFor="category">Category</label>
                    <input
                      type="text"
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      placeholder="e.g., Tutorial"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="tags">Tags (comma-separated)</label>
                    <input
                      type="text"
                      id="tags"
                      name="tags"
                      value={formData.tags}
                      onChange={handleChange}
                      placeholder="e.g., react, nextjs"
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="content">Content (Markdown) *</label>
                  <textarea
                    id="content"
                    name="content"
                    value={formData.content}
                    onChange={handleChange}
                    rows="15"
                    required
                    placeholder="Write your post in Markdown format..."
                  />
                </div>

                <button type="submit" className={styles.submitBtn}>
                  Create Post
                </button>
              </form>
            </section>

            <section className={styles.listSection}>
              <h2>Existing Posts</h2>
              {loading ? (
                <p>Loading posts...</p>
              ) : posts.length === 0 ? (
                <p className={styles.noPosts}>No posts found.</p>
              ) : (
                <div className={styles.postsList}>
                  {posts.map(post => (
                    <div key={post.slug} className={styles.postItem}>
                      <div>
                        <h3>{post.title}</h3>
                        <p className={styles.postMeta}>
                          By {post.author} • {new Date(post.publishedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete(post.slug)}
                        className={styles.deleteBtn}
                      >
                        Delete
                      </button>
                    </div>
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
