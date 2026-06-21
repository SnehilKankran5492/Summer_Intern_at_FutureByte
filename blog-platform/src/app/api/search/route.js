import { searchPosts } from '@/lib/blog';
import { NextResponse } from 'next/server';

export async function GET(request) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q');

  if (!query || query.trim().length === 0) {
    return NextResponse.json([]);
  }

  const results = await searchPosts(query);
  return NextResponse.json(results);
}
