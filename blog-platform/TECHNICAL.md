# Technical Documentation - Blog Platform

## Architecture Overview

### Next.js App Router Structure
```
app/
├── (blog pages)
├── (api routes)
└── (admin pages)
```

All pages use the App Router with React Server Components by default.

## Key Technologies

### Framework & Runtime
- **Next.js 16** - Latest React framework with App Router
- **React 19** - Modern UI library with concurrent features
- **Node.js** - Server runtime

### Content Processing
- **gray-matter** (v4.0.3) - Extracts YAML frontmatter from markdown files
- **marked** (v14.1.2) - Converts markdown to HTML with proper escaping
- **File System** - Posts stored as markdown files for easy version control

### Styling
- **CSS Modules** - Component-scoped styling
- **Global CSS** - Shared styles in `globals.css`
- **Responsive Design** - Mobile-first approach with media queries

## Performance Features

### ISR (Incremental Static Regeneration)
```javascript
export const revalidate = 3600; // 1 hour
```

- Blog listing page revalidates every hour
- Individual post pages revalidate on demand
- Tag pages regenerate when posts update

### Static Generation
- Post pages pre-generated at build time via `generateStaticParams()`
- Tag pages pre-generated for known tags
- Results in minimal server computation

### Caching Strategy
1. **Build Time** - Posts compiled to HTML from markdown
2. **Runtime** - ISR checks for stale content every hour
3. **Browser** - HTTP headers set for client-side caching

## Data Flow

### Blog Data Pipeline
```
markdown file (.md) 
  → gray-matter (parse frontmatter)
  → marked (render HTML)
  → post object (with metadata & HTML)
  → page component (display)
```

### Reading Time Calculation
```javascript
HTML → remove tags → count words → ÷ 200 wpm → round up
```

### Search Flow
```javascript
client input 
  → search API (/api/search) 
  → getAllPosts() 
  → filter by title/excerpt/tags 
  → return results
```

## API Design

### RESTful Endpoints

#### Posts Management
```
GET /api/posts                      # Fetch all posts
GET /api/posts?slug=post-slug       # Fetch specific post
POST /api/posts                     # Create new post (file-based)
DELETE /api/posts?slug=post-slug    # Delete post
```

#### Search
```
GET /api/search?q=query             # Full-text search
```

#### Comments
```
GET /api/comments?slug=slug         # Get comments for post
POST /api/comments                  # Add new comment
```

### Error Handling
- 400: Bad Request (missing fields)
- 404: Not Found (post doesn't exist)
- 409: Conflict (post title already exists)
- 500: Server Error (file system issues)

## Component Architecture

### Client vs Server Components

#### Server Components
- `BlogCard` (no state) ✓
- `BlogHeader` (no interactivity) ✓
- `page.js` files (data fetching) ✓

#### Client Components
- `Comments.js` - 'use client' (form submission)
- `/blog/search/page.js` - 'use client' (search input)
- `/admin/page.js` - 'use client' (form handling)

### Component Hierarchy
```
RootLayout
├── BlogHeader
├── Main Content
│   ├── BlogCard (repeated)
│   ├── Comments (client)
│   └── Forms (client)
└── Footer
```

## Markdown Processing

### Supported Markdown Features
```markdown
# Headings (h1-h6)
**Bold** and *italic*
[Links](url)
- Lists
  - Nested items
1. Numbered lists
> Blockquotes
`inline code`
```

Code blocks (with syntax highlighting potential):
````javascript
const hello = "world";
````

### Frontmatter Format
```yaml
---
title: "String"
author: "String"
publishedAt: "YYYY-MM-DD"
category: "String"
tags: ["String", "Array"]
featured: boolean
---
```

### HTML Output
- Sanitized (no XSS risks)
- Escaped special characters
- Proper heading hierarchy
- Link target="_blank" for external links

## SEO Optimization

### Meta Tags
```javascript
export const metadata = {
  title: "Page Title",
  description: "Meta description",
  keywords: ["tag1", "tag2"],
  authors: [{ name: "Author" }],
  openGraph: {
    title: "OG Title",
    description: "OG Description",
    type: "article|website",
    url: "https://example.com",
    publishedTime: "2026-06-15",
    authors: ["Author Name"],
    tags: ["tag1", "tag2"],
  },
};
```

### Structured Data
- Proper heading hierarchy (h1 → h2 → h3)
- Alt text on images
- Internal linking via `<Link>` components
- Social media sharing via Open Graph

## Security Considerations

### Input Validation
- Post validation: title, author, content required
- Comment validation: name, email, content required
- Email validation on client (basic)

### Output Sanitization
- marked library escapes HTML
- No `dangerouslySetInnerHTML` without proper sanitization
- File paths validated to prevent directory traversal

### Rate Limiting
- Not implemented (consider for production)
- Add with middleware for API routes

## State Management

### Global State
- Used minimally (search query, form state)
- React hooks for local component state
- No Redux/Context API needed for this project

### Data Fetching
- Server components fetch synchronously
- Client components use fetch() API
- No loading states needed in server components

## File System Operations

### Reading Posts
```javascript
fs.readdirSync(postsDirectory)     // Get all .md files
fs.readFileSync(filepath, 'utf-8') // Read post content
```

### Writing Posts
```javascript
fs.writeFileSync(filepath, content) // Save new post
```

### Deleting Posts
```javascript
fs.unlinkSync(filepath)             // Remove post file
```

## Build Optimization

### Code Splitting
- Each page generates separate bundle
- Components lazy-loaded as needed
- Middleware can compress responses

### Asset Optimization
- Markdown compiled at build time
- CSS modules tree-shaken
- Next.js automatic code splitting

### Bundle Analysis
```bash
npm install --save-dev @next/bundle-analyzer
# Then check bundle sizes
```

## Testing Considerations

### Unit Tests
- Blog utilities in `lib/blog.js`
- Reading time calculation
- Markdown parsing

### Integration Tests
- API routes with fetch
- Full page rendering
- Search functionality

### E2E Tests
- Cypress or Playwright
- Create/edit/delete posts
- Search and filter

## Scaling Considerations

### For Small Audiences (current)
- File-based storage works well
- ISR handles traffic spikes
- Single-server deployment sufficient

### For Medium Growth
- Add database (PostgreSQL)
- Implement Redis caching
- Add CDN for static assets
- Set up analytics

### For Large Scale
- Multi-region deployment
- Database sharding
- Message queue for comments
- Third-party comment service
- Search engine (Elasticsearch)

## Environment Variables

### Optional Settings (future)
```
DATABASE_URL=postgresql://...
ANALYTICS_ID=...
COMMENT_SERVICE_API_KEY=...
```

Currently all functionality works without env vars.

## Performance Metrics

### Target Web Vitals
- LCP: < 2.5s (Largest Contentful Paint)
- FID: < 100ms (First Input Delay)
- CLS: < 0.1 (Cumulative Layout Shift)

### Current Implementation
- Static pages achieve excellent LCP
- Minimal JavaScript keeps FID low
- CSS modules prevent layout shift

## Deployment Checklist

- [ ] Node.js 18+ installed
- [ ] Dependencies installed (`npm install`)
- [ ] Build succeeds (`npm run build`)
- [ ] No build warnings
- [ ] Sample posts visible
- [ ] Search functionality works
- [ ] Admin panel loads
- [ ] Comments system functions
- [ ] Mobile responsive
- [ ] Meta tags present

## Monitoring & Debugging

### Development Tools
- Next.js DevTools in browser
- Chrome DevTools for performance
- Network tab for API calls

### Logging
- Server logs in console
- Client errors in browser console
- Consider logging service for production

### Performance Profiling
```bash
npm run build -- --debug
```

## Future Enhancements

1. **Database Integration**
   - Replace file system with PostgreSQL
   - Use Prisma ORM
   - Add migrations

2. **Advanced Features**
   - Email notifications
   - Scheduled posts
   - Draft support
   - Post versioning
   - Collaborative editing

3. **Monetization**
   - Paywalls
   - Sponsorships
   - Email newsletter

4. **Community**
   - User accounts
   - Reputation system
   - Content moderation
   - User profiles

5. **SEO**
   - XML sitemap
   - RSS feeds
   - Schema.org markup
   - Breadcrumbs

6. **Performance**
   - Image optimization
   - Advanced caching
   - Edge functions
   - Analytics

---

For questions about implementation details, refer to specific files or BLOG_SETUP.md
