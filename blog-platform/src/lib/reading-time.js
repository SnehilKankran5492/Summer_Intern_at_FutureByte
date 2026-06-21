export function calculateReadingTime(html) {
  const text = html.replace(/<[^>]*>/g, '');
  const wordsPerMinute = 200;
  const wordCount = text.split(/\s+/).filter(word => word.length > 0).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return { minutes, wordCount };
}

export function getReadingTimeText(minutes) {
  if (minutes < 1) {
    return 'Less than a minute read';
  }
  return `${minutes} min read`;
}
