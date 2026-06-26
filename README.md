# Lens Automation — Blog Update

This update adds a full blog system to your existing site.

## What's New

- `/blog` — Blog listing page with category filters and featured post
- `/blog/:slug` — Individual post pages with rich content
- Sanity CMS integration — write posts from sanity.io/studio
- React Router — smooth navigation between pages

---

## How to Apply This Update

### Step 1 — Copy new files into your project

Copy these files into your existing `lens-automation` folder:

**New files to ADD:**
```
src/pages/BlogListing.jsx   → src/pages/BlogListing.jsx
src/pages/BlogPost.jsx      → src/pages/BlogPost.jsx
src/lib/sanity.js           → src/lib/sanity.js
```

**Files to REPLACE:**
```
src/App.jsx                 → replace existing src/App.jsx
src/components/Navbar.jsx   → replace existing src/components/Navbar.jsx
package.json                → replace existing package.json
```

### Step 2 — Install new dependencies

```bash
npm install
```

### Step 3 — Set up Sanity schema

1. Go to sanity.io/manage/project/pwf6sq6x
2. Click "Schema" or use Sanity CLI to deploy schema
3. Or manually create a "post" document type in your Sanity studio

### Step 4 — Test locally

```bash
npm run dev
```

Visit http://localhost:5173/blog

### Step 5 — Build and deploy

```bash
npm run build
```

Drag `dist` folder to Netlify Drop.

---

## Writing Your First Post

1. Go to https://pwf6sq6x.sanity.studio
2. Click "New Post"
3. Fill in: Title, Category, Excerpt, Body
4. Toggle "Featured" on for your first post
5. Click Publish

Your post will appear live on lensautomation.co.ke/blog instantly!

---

## Post Categories

- Content Strategy
- Social Media Tips  
- Client Stories
- Behind the Scenes
- Marketing News
- Industry Trends

---

Lens Automation Ltd. © 2026 · Kilimani, Nairobi
