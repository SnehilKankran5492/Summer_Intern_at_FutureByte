# Dev Blog Platform

A modern, full-featured blog platform built with Next.js 16, featuring server-side rendering, dynamic routing, markdown support, and ISR (Incremental Static Regeneration).

## Features

### ✨ Core Features
- **Blog Listing Page** - Display all posts with excerpts and metadata
- **Individual Blog Posts** - Full content with markdown rendering, author info, and reading time
- **Dynamic Routing** - Posts use dynamic `[slug]` patterns for clean URLs
- **Markdown Support** - Write posts in markdown with automatic HTML rendering
- **ISR (Incremental Static Regeneration)** - Automatic revalidation every hour
- **Reading Time Estimator** - Automatic calculation of reading time per post
- **SEO Optimization** - Meta tags, Open Graph support, and proper metadata

### 🔍 Search & Discovery
- **Search Functionality** - Full-text search across all posts
- **Tags/Categories** - Filter posts by tags and categories
- **Featured Posts** - Highlight important content on the homepage
- **Recent Posts** - Latest content easily accessible

### 👥 Admin Features
- **Admin Dashboard** - Create, edit, and delete blog posts
- **Markdown Editor** - Write posts directly in markdown format
- **Post Management** - View all posts with quick delete option

### 💬 Community
- **Comments System** - Basic comment functionality with name, email, and content
- **Comment Persistence** - Comments stored in JSON format

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── comments/route.js      # Comments API
│   │   ├── posts/route.js         # Posts API
│   │   └── search/route.js        # Search API
│   ├── blog/
│   │   ├── [slug]/
│   │   │   ├── page.js            # Blog post detail page
│   │   │   └── page.module.css
│   │   ├── tag/[tag]/
│   │   │   ├── page.js            # Tag filtering page
│   │   │   └── page.module.css
│   │   ├── search/
│   │   │   ├── page.js            # Search page
│   │   │   └── page.module.css
│   │   ├── page.js                # Blog listing page
│   │   └── page.module.css
│   ├── admin/
│   │   ├── page.js                # Admin dashboard
│   │   └── page.module.css
│   ├── layout.js                  # Root layout
│   ├── page.js                    # Homepage
│   ├── page.module.css
│   └── globals.css
├── components/
│   ├── BlogCard.js                # Blog post card component
│   ├── BlogCard.module.css
│   ├── BlogHeader.js              # Header with navigation
│   ├── BlogHeader.module.css
│   ├── Comments.js                # Comments section
│   └── Comments.module.css
├── lib/
│   ├── blog.js                    # Blog operations & utilities
│   ├── markdown.js                # Markdown parsing & HTML rendering
│   └── reading-time.js            # Reading time calculation
└── data/
    ├── posts/                     # Markdown blog posts
    └── comments.json              # Comments storage
```

## Getting Started

### Prerequisites
- Node.js 18+ or higher
- npm or yarn package manager

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Run the development server:**
```bash
npm run dev
```

3. **Open your browser and visit:**
```
http://localhost:3000
```

## Usage Guide

### Writing Blog Posts

Blog posts are stored as Markdown files in `src/data/posts/` directory. Each post has frontmatter metadata:

```markdown
---
title: "Post Title"
author: "Author Name"
publishedAt: "2026-06-15"
category: "Tutorial"
tags: ["react", "nextjs", "tutorial"]
featured: true
---

# Post Title

Your markdown content here...

## Section Title

More content with **bold** and *italic* text.
```

**Frontmatter Fields:**
- `title` (required) - Post title
- `author` (required) - Author name
- `publishedAt` (required) - Publication date (YYYY-MM-DD format)
- `category` (optional) - Post category
- `tags` (optional) - Array of tags for filtering
- `featured` (optional) - Boolean to highlight on homepage

### Admin Dashboard

1. Navigate to `/admin`
2. Fill in the post form with:
   - Title
   - Author
   - Publication date
   - Category
   - Tags (comma-separated)
   - Markdown content
3. Click "Create Post"
4. View existing posts and delete as needed

### Features in Action

#### Homepage
- Featured posts showcase
- Recent posts listing
- Call-to-action buttons

#### Blog Page
- All posts with excerpts
- Quick links and search

#### Individual Post
- Full markdown-rendered content
- Author and publication info
- Reading time estimate
- Tag navigation links
- Comment section

#### Search
- Full-text search across titles, content, and tags
- Real-time results

#### Tag Filtering
- View all posts with a specific tag
- URL: `/blog/tag/[tagname]`

## API Endpoints

### Posts API
- `GET /api/posts` - Get all posts
- `GET /api/posts?slug=post-slug` - Get specific post
- `POST /api/posts` - Create new post (requires: title, author, content, publishedAt)
- `DELETE /api/posts?slug=post-slug` - Delete post

### Search API
- `GET /api/search?q=search-query` - Search posts

### Comments API
- `GET /api/comments?slug=post-slug` - Get comments for post
- `POST /api/comments` - Add comment (requires: slug, name, email, content)

## Technologies Used

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **CSS Modules** - Scoped styling

### Content Processing
- **gray-matter** - YAML frontmatter parsing
- **marked** - Markdown to HTML conversion

### Data Storage
- **File System** - Markdown posts in `/src/data/posts/`
- **JSON** - Comments in `/src/data/comments.json`

## Deployment

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
1. Connect your GitHub repository
2. Vercel automatically detects Next.js configuration
3. Set environment variables if needed
4. Deploy!

**Note:** Comments are stored locally in JSON. For production with persistent comments, consider:
- Using a database (PostgreSQL, MongoDB)
- Cloud storage solutions
- Third-party comment services

## Performance Features

- **ISR** - Pages revalidate every hour automatically
- **Static Generation** - Posts pre-rendered at build time
- **Markdown Caching** - Posts cached and revalidated efficiently
- **Responsive Images** - Optimized image delivery
- **SEO Optimized** - Proper meta tags and structured data

## Customization

### Styling
- Edit CSS modules in respective components
- Update global styles in `src/app/globals.css`
- Color scheme: Primary (#667eea), Secondary (#764ba2)

### Adding Features
- Create new API routes in `src/app/api/`
- Add components in `src/components/`
- Extend markdown rendering in `src/lib/markdown.js`

### Database Integration
Replace file-based storage with a database:
1. Install database client (Prisma, Drizzle, etc.)
2. Update `lib/blog.js` to use database queries
3. Update API routes for database operations

## Sample Posts

Three sample blog posts are included:
1. **Getting Started with Next.js 14** - Tutorial
2. **Building Scalable React Applications** - Architecture
3. **CSS-in-JS vs CSS Modules** - Frontend

## Troubleshooting

### Build Errors
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Comments Not Saving
- Check `src/data/comments.json` exists
- Verify write permissions on `src/data/` directory

### Markdown Not Rendering
- Ensure frontmatter is properly formatted with `---` delimiters
- Check markdown syntax is valid

## Contributing

Feel free to:
- Add new features
- Improve styling
- Optimize performance
- Add more sample posts

## License

MIT License - Feel free to use this project for personal and commercial purposes.

## Support

For issues or questions:
1. Check existing blog posts for solutions
2. Review the API documentation
3. Check component implementations in `src/components/`

---

**Happy blogging! 📝**
