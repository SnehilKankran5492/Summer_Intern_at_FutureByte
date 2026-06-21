'use client';

import { useState, FormEvent } from 'react';
import { useEffect } from 'react';
import BlogHeader from '@/components/BlogHeader';
import BlogCard from '@/components/BlogCard';
import styles from './page.module.css';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);

    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await response.json();
      setResults(data);
    } catch (error) {
      console.error('Search failed:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <BlogHeader />
      <main className={styles.main}>
        <div className={styles.container}>
          <h1>Search Posts</h1>

          <form onSubmit={handleSearch} className={styles.searchForm}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                placeholder="Search by title, content, or tags..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className={styles.input}
              />
              <button type="submit" disabled={loading} className={styles.button}>
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>

          <div className={styles.results}>
            {searched && (
              <>
                <p className={styles.resultCount}>
                  {loading ? 'Searching...' : `Found ${results.length} ${results.length === 1 ? 'result' : 'results'}`}
                </p>

                {results.length === 0 && !loading && (
                  <p className={styles.noResults}>
                    No posts found matching "{query}". Try different keywords!
                  </p>
                )}

                {results.map(post => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </>
            )}
          </div>
        </div>
      </main>
    </>
  );
}
