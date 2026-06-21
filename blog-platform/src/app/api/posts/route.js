import { getAllPosts, getPostBySlug } from '@/lib/blog';
import { parseMarkdown } from '@/lib/markdown';
import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

const postsDirectory = path.join(process.cwd(), 'src/data/posts');

export async function GET(request) {
  const searchParams = request.nextUrl.searchParams;
  const slug = searchParams.get('slug');

  if (slug) {
    const post = await getPostBySlug(slug);
    return NextResponse.json(post);
  }

  const posts = await getAllPosts();
  return NextResponse.json(posts);
}

export async function POST(request) {
  try {
    const data = await request.json();
    const { title, author, content, tags = '', category, publishedAt } = data;

    if (!title || !author || !content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    const existingFile = path.join(postsDirectory, `${slug}.md`);
    if (fs.existsSync(existingFile)) {
      return NextResponse.json(
        { error: 'Post with this title already exists' },
        { status: 409 }
      );
    }

    // Create frontmatter
    const frontmatter = {
      title,
      author,
      publishedAt,
      category: category || 'General',
      tags: tags.split(',').map(t => t.trim()).filter(t => t),
      featured: false,
    };

    const markdownContent = `---
title: "${title}"
author: "${author}"
publishedAt: "${publishedAt}"
category: "${frontmatter.category}"
tags: ${JSON.stringify(frontmatter.tags)}
featured: false
---

${content}`;

    fs.writeFileSync(existingFile, markdownContent);

    return NextResponse.json(
      { slug, ...frontmatter, message: 'Post created successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating post:', error);
    return NextResponse.json(
      { error: 'Failed to create post' },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const slug = searchParams.get('slug');

    if (!slug) {
      return NextResponse.json(
        { error: 'Missing slug parameter' },
        { status: 400 }
      );
    }

    const filepath = path.join(postsDirectory, `${slug}.md`);

    if (!fs.existsSync(filepath)) {
      return NextResponse.json(
        { error: 'Post not found' },
        { status: 404 }
      );
    }

    fs.unlinkSync(filepath);

    return NextResponse.json(
      { message: 'Post deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error deleting post:', error);
    return NextResponse.json(
      { error: 'Failed to delete post' },
      { status: 500 }
    );
  }
}
