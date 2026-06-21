# 🚀 Quick Start Guide - Blog Platform

## Prerequisites
- Node.js 18+ ([Download](https://nodejs.org/))
- npm (comes with Node.js)
- A code editor (VS Code recommended)

## 1️⃣ Installation

```bash
# Navigate to project directory
cd /path/to/blog-platform

# Install dependencies
npm install
```

## 2️⃣ Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 3️⃣ Explore the Application

### 🏠 Homepage
- Visit the homepage to see featured and recent posts
- Click "Read All Posts" to view the full blog

### 📝 Blog Features
- **Blog Page** - `/blog` - All posts with search
- **Individual Post** - `/blog/getting-started-nextjs-14` - Read full posts
- **Search** - `/blog/search` - Find posts by keywords
- **Tags** - `/blog/tag/react` - Filter by tags

### 🔧 Admin Panel
- Visit `/admin` to create, view, and delete posts
- Create markdown posts with metadata
- See all existing posts

## 4️⃣ Create Your First Post

### Method 1: Using Admin Dashboard
1. Go to `http://localhost:3000/admin`
2. Fill in the form:
   - Title: "My First Post"
   - Author: "Your Name"
   - Category: "General"
   - Tags: "react,nextjs" (comma-separated)
   - Content: Write in Markdown
   - Date: Today's date
3. Click "Create Post"

### Method 2: Direct File
Create a new `.md` file in `src/data/posts/`:

```markdown
---
title: "My First Post"
author: "Your Name"
publishedAt: "2026-06-20"
category: "Tutorial"
tags: ["react", "nextjs"]
featured: false
---

# My First Post

Welcome to my blog! This is my first post written in **Markdown**.

## Section 1
Some content here...

## Section 2
More content...
```

Then restart the dev server to see the changes.

## 5️⃣ Production Build

```bash
# Create optimized production build
npm run build

# Start production server
npm start
```

## 📚 Key URLs

| URL | Purpose |
|-----|---------|
| `/` | Homepage |
| `/blog` | All blog posts |
| `/blog/[slug]` | Individual post |
| `/blog/search` | Search posts |
| `/blog/tag/[tag]` | Filter by tag |
| `/admin` | Admin dashboard |

## 🎨 Customization

### Change Colors
Edit `src/app/globals.css` and search for color values:
- Primary: `#667eea`
- Secondary: `#764ba2`

### Update Header
Edit `src/components/BlogHeader.js`:
- Change logo and title
- Update navigation links

### Modify Homepage
Edit `src/app/page.js`:
- Change hero section text
- Adjust featured posts count
- Update CTA section

## 📁 Project Structure

```
blog-platform/
├── src/
│   ├── app/              # Next.js app routes
│   ├── components/       # Reusable components
│   ├── lib/             # Utilities & helpers
│   └── data/
│       ├── posts/       # Markdown blog posts
│       └── comments.json# Comments storage
├── public/              # Static files
├── package.json
└── README.md
```

## 🔍 Troubleshooting

### Port 3000 already in use?
```bash
npm run dev -- -p 3001
```

### Build errors?
```bash
# Clear cache and rebuild
rm -rf .next
npm run build
```

### Changes not showing?
- Restart the dev server
- Clear browser cache (Ctrl+Shift+Delete)

## 📚 Documentation

- **Full Setup Guide**: See `BLOG_SETUP.md`
- **API Endpoints**: See `BLOG_SETUP.md#api-endpoints`
- **Markdown Format**: See `BLOG_SETUP.md#writing-blog-posts`

## 🚢 Deployment

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

### Deploy to Other Platforms
- Netlify, Railway, Heroku, AWS, etc. all support Next.js
- Build: `npm run build`
- Start: `npm start`

## 💡 Tips

- **Hot Reload**: Changes auto-refresh in dev mode
- **ISR**: Posts cache for 1 hour, then check for updates
- **Comments**: Stored locally in JSON (add database for production)
- **SEO**: All pages have proper meta tags automatically

## 🆘 Need Help?

1. Check `BLOG_SETUP.md` for detailed documentation
2. Review sample posts in `src/data/posts/`
3. Check component implementations in `src/components/`

---

**Happy Blogging! 📝✨**
