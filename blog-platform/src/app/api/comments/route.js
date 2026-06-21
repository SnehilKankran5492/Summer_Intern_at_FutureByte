import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

const commentsFile = path.join(process.cwd(), 'src/data/comments.json');

function ensureCommentsFile() {
  if (!fs.existsSync(commentsFile)) {
    fs.writeFileSync(commentsFile, JSON.stringify({}));
  }
}

function getComments() {
  ensureCommentsFile();
  const content = fs.readFileSync(commentsFile, 'utf-8');
  return JSON.parse(content);
}

function saveComments(comments) {
  fs.writeFileSync(commentsFile, JSON.stringify(comments, null, 2));
}

export async function GET(request) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const slug = searchParams.get('slug');

    const allComments = getComments();

    if (slug) {
      return NextResponse.json(allComments[slug] || []);
    }

    return NextResponse.json(allComments);
  } catch (error) {
    console.error('Error fetching comments:', error);
    return NextResponse.json(
      { error: 'Failed to fetch comments' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    const { slug, name, email, content } = data;

    if (!slug || !name || !email || !content) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const allComments = getComments();

    if (!allComments[slug]) {
      allComments[slug] = [];
    }

    const newComment = {
      name,
      email,
      content,
      createdAt: new Date().toISOString(),
    };

    allComments[slug].push(newComment);
    saveComments(allComments);

    return NextResponse.json(newComment, { status: 201 });
  } catch (error) {
    console.error('Error creating comment:', error);
    return NextResponse.json(
      { error: 'Failed to create comment' },
      { status: 500 }
    );
  }
}
