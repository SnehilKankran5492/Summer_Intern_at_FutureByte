import { marked } from 'marked';
import matter from 'gray-matter';

export async function parseMarkdown(content) {
  const { data, content: markdown } = matter(content);
  const html = await marked(markdown);
  return { frontmatter: data, html };
}

export async function markdownToHtml(markdown) {
  return await marked(markdown);
}

export function extractExcerpt(html, wordCount = 50) {
  const text = html.replace(/<[^>]*>/g, '');
  const words = text.split(/\s+/);
  return words.slice(0, wordCount).join(' ') + (words.length > wordCount ? '...' : '');
}
