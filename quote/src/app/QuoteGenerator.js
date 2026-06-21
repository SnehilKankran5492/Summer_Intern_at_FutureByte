'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';

const colorPalettes = [
  { bg: '#FF6B6B', text: '#FFFFFF', accent: '#FFE66D' },
  { bg: '#4ECDC4', text: '#FFFFFF', accent: '#FFE66D' },
  { bg: '#45B7D1', text: '#FFFFFF', accent: '#F7DC6F' },
  { bg: '#F7B731', text: '#FFFFFF', accent: '#5f27cd' },
  { bg: '#5f27cd', text: '#FFFFFF', accent: '#FF6B9D' },
  { bg: '#00D2D3', text: '#FFFFFF', accent: '#FF6348' },
  { bg: '#FF85A2', text: '#FFFFFF', accent: '#FFE66D' },
  { bg: '#A8E6CF', text: '#2D3436', accent: '#FF8B94' },
  { bg: '#FFD3B6', text: '#2D3436', accent: '#FF9AA2' },
  { bg: '#3D5A80', text: '#FFFFFF', accent: '#98D8C8' },
  { bg: '#F38181', text: '#FFFFFF', accent: '#AA96DA' },
  { bg: '#FCBAD3', text: '#FFFFFF', accent: '#A8D8EA' },
];

export default function QuoteGenerator() {
  const [quote, setQuote] = useState(null);
  const [author, setAuthor] = useState('');
  const [currentPalette, setCurrentPalette] = useState(colorPalettes[0]);
  const [loading, setLoading] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [favorites, setFavorites] = useState([]);

  // Load favorites from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('favoriteQuotes');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
  }, []);

  // Fetch a random quote
  const fetchQuote = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/quote');
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch quote');
      }
      
      setQuote(data.content);
      setAuthor(data.author);
      
      // Set random color palette
      const randomPalette = colorPalettes[Math.floor(Math.random() * colorPalettes.length)];
      setCurrentPalette(randomPalette);

      // Check if this quote is already favorited
      const isAlreadyFavorite = favorites.some(fav => fav.content === data.content);
      setIsFavorite(isAlreadyFavorite);
    } catch (error) {
      console.error('Error fetching quote:', error);
      setQuote('Unable to fetch quote. This might be a network issue. Please try again.');
      setAuthor('Error');
    }
    setLoading(false);
  };

  // Toggle favorite status
  const toggleFavorite = () => {
    if (!quote) return;

    let updatedFavorites;
    if (isFavorite) {
      updatedFavorites = favorites.filter(fav => fav.content !== quote);
    } else {
      updatedFavorites = [...favorites, { content: quote, author }];
    }

    setFavorites(updatedFavorites);
    localStorage.setItem('favoriteQuotes', JSON.stringify(updatedFavorites));
    setIsFavorite(!isFavorite);
  };

  // Load on component mount
  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div className={styles.generatorContainer} style={{ backgroundColor: currentPalette.bg }}>
      <div className={styles.quoteCard}>
        {loading ? (
          <p className={styles.loading} style={{ color: currentPalette.text }}>
            Loading quote...
          </p>
        ) : (
          <>
            <div className={styles.quoteContent}>
              <svg
                className={styles.quoteIcon}
                viewBox="0 0 24 24"
                fill="currentColor"
                style={{ color: currentPalette.accent }}
              >
                <path d="M3 21c3 0 7-1 7-8V5c0-1.25-4.75-5-7-5S0 3.75 0 5c0 0 0 3 0 8c0 7 4 9 7 9zm15-5v-2h-4v2h4z" />
              </svg>
              <p
                className={styles.quoteText}
                style={{ color: currentPalette.text }}
              >
                {quote}
              </p>
              <p
                className={styles.authorText}
                style={{ color: currentPalette.accent }}
              >
                — {author}
              </p>
            </div>

            <div className={styles.actions}>
              <button
                className={`${styles.starButton} ${isFavorite ? styles.favorited : ''}`}
                onClick={toggleFavorite}
                style={{
                  backgroundColor: isFavorite ? currentPalette.accent : 'transparent',
                  borderColor: currentPalette.accent,
                  color: isFavorite ? currentPalette.bg : currentPalette.accent,
                }}
                title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                {isFavorite ? '★' : '☆'}
              </button>
              <button
                className={styles.newQuoteButton}
                onClick={fetchQuote}
                style={{
                  backgroundColor: currentPalette.accent,
                  color: currentPalette.bg,
                }}
              >
                New Quote
              </button>
            </div>
          </>
        )}
      </div>

      {/* Favorites Section */}
      {favorites.length > 0 && (
        <div className={styles.favoritesSection}>
          <h2 style={{ color: currentPalette.text }}>Your Favorite Quotes ({favorites.length})</h2>
          <div className={styles.favoritesList}>
            {favorites.map((fav, index) => (
              <div
                key={index}
                className={styles.favoriteItem}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  borderLeft: `4px solid ${currentPalette.accent}`,
                }}
              >
                <p style={{ color: currentPalette.text }}>{fav.content}</p>
                <p style={{ color: currentPalette.accent, fontSize: '0.85rem' }}>
                  — {fav.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
