import fs from 'fs';
import path from 'path';
import { parseMarkdown, extractExcerpt } from './markdown';
import { calculateReadingTime, getReadingTimeText } from './reading-time';

const postsDirectory = path.join(process.cwd(), 'src/data/posts');

function getPostFilenames() {
  return fs.readdirSync(postsDirectory).filter(file => file.endsWith('.md'));
}

export async function getAllPosts() {
  const filenames = getPostFilenames();
  
  const posts = await Promise.all(
    filenames.map(async (filename) => {
      const slug = filename.replace(/\.md$/, '');
      return getPostBySlug(slug);
    })
  );

  return posts.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
}

export async function getPostBySlug(slug) {
  const filepath = path.join(postsDirectory, `${slug}.md`);
  
  if (!fs.existsSync(filepath)) {
    return null;
  }

  const content = fs.readFileSync(filepath, 'utf-8');
  const { frontmatter, html } = await parseMarkdown(content);
  const readingTime = calculateReadingTime(html);

  return {
    slug,
    ...frontmatter,
    html,
    readingTime: getReadingTimeText(readingTime.minutes),
    readingTimeMinutes: readingTime.minutes,
    excerpt: extractExcerpt(html, 50),
  };
}

export function getSlugsForStaticGeneration() {
  return getPostFilenames().map(file => ({
    slug: file.replace(/\.md$/, ''),
  }));
}

export async function getPostsByTag(tag) {
  const posts = await getAllPosts();
  return posts.filter(post => 
    post.tags && post.tags.includes(tag)
  );
}

export async function getPostsByCategory(category) {
  const posts = await getAllPosts();
  return posts.filter(post => post.category === category);
}

export async function getAllTags() {
  const posts = await getAllPosts();
  const tagsSet = new Set();
  
  posts.forEach(post => {
    if (post.tags && Array.isArray(post.tags)) {
      post.tags.forEach(tag => tagsSet.add(tag));
    }
  });

  return Array.from(tagsSet).sort();
}

export async function getAllCategories() {
  const posts = await getAllPosts();
  const categoriesSet = new Set();
  
  posts.forEach(post => {
    if (post.category) {
      categoriesSet.add(post.category);
    }
  });

  return Array.from(categoriesSet).sort();
}

export async function searchPosts(query) {
  const posts = await getAllPosts();
  const lowerQuery = query.toLowerCase();

  return posts.filter(post => 
    post.title.toLowerCase().includes(lowerQuery) ||
    post.excerpt.toLowerCase().includes(lowerQuery) ||
    (post.tags && post.tags.some(tag => tag.toLowerCase().includes(lowerQuery)))
  );
}
