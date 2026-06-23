# AuraBlog // Premium Next.js Blog Application

AuraBlog is a full-featured, high-performance developer and designer space designed with Next.js 15, React 19, Tailwind CSS v4, and TanStack React Query. It is built to showcase pixel-perfect aesthetics, smooth micro-interactions, responsive grids, hybrid Server-Side Rendering (SSR), and accessible elements.

---

## 🚀 Technology Stack

- **Core**: Next.js 15 (App Router, React 19)
- **Data Fetching & Caching**: TanStack React Query v5 (client-side caching, optimistic rendering, prefetching support)
- **Styling**: Tailwind CSS v4.0 (modern variables, theme definitions in CSS, CSS-only config)
- **Animations**: Framer Motion (page animations, category tabs transitions, card fade-in grid)
- **Icons**: Lucide React
- **Language**: TypeScript (fully typed routes, components, and API schemas)

---

## ✨ Features

### 1. Hybrid Server-Side Rendering (SSR) & Client Hydration
- Initial HTML pre-renders on the server, loading content instantly and optimizing the page for search engine crawlers.
- On mount, TanStack React Query hydrates the server-fetched state into the client-side cache. No double-fetching, no layout shifts, and zero latency on initial render.

### 2. Modern & Responsive UI Layouts (Dribbble Inspired)
- A highly polished default dark mode that switches to a clean slate light mode. Choices are persisted inside `localStorage`.
- Fluid hover states (image zoom, container translation, badge highlights) and smooth micro-animations using Framer Motion.
- Fully responsive columns: Grid scales from 3 columns on large displays, 2 on tablets, to a single column on mobile viewports.

### 3. Smart Search & Filters
- **Global Keybind**: Pressing the `/` key at any point on the homepage automatically focuses the search input.
- **Debounced Input**: Search values are debounced by `250ms` before querying local API Route handlers, minimizing layout thrashing and background fetches.
- **Category Tabs**: Filter blog posts between "All", "Tech", "Design", and "Productivity" in real time.

### 4. Interactive Engagement (Dynamic Routing)
- Dynamic Route `posts/[id]` maps details for each article.
- A floating engagement panel allows liking posts and copying the shareable URL with a success state indicator.
- Interactive comments section: Add comments using React Query mutations, updating the page instantly.

### 5. SEO & Accessibility (a11y) Compliance
- Dynamically generated SEO tags (Title, Description, and OpenGraph cover images) using Next.js Metadata API.
- Semantic HTML tags (`<header>`, `<main>`, `<article>`, `<aside>`, `<footer>`) are used throughout the application.
- Keyboard accessible inputs, buttons, and form tags with descriptive accessibility attributes (`aria-label`, `<kbd>`, focus states).

---

## 📂 Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── posts/
│   │       ├── route.ts           # GET: retrieve & filter posts list
│   │       └── [id]/
│   │           └── route.ts       # GET: single post, POST: comments, PATCH: likes
│   ├── getQueryClient.ts          # Server/Client QueryClient manager
│   ├── globals.css                # Tailwind CSS v4 variables & base styles
│   ├── layout.tsx                 # Root layout with custom Outfit/Jakarta fonts
│   ├── page.tsx                   # Homepage Server Component (Prefetches posts)
│   ├── providers.tsx              # React Query provider wrapper
│   └── theme-provider.tsx         # Dark/Light mode theme provider
├── components/
│   ├── Header.tsx                 # Sticky navigation with theme toggle
│   ├── Footer.tsx                 # Footer with newsletter form
│   ├── PostCard.tsx               # Grid preview card
│   ├── PostGridClient.tsx         # client-side grid manager (search & tabs)
│   └── PostDetailClient.tsx       # client-side details wrapper (comments, likes)
├── lib/
│   ├── api.ts                     # API fetch functions for server & client
│   └── mockData.ts                # In-memory mock database & actions
```

---

## ⚙️ Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the blog.

### 3. Verify ESLint Compliance
```bash
npm run lint
```

### 4. Build Production Bundle
```bash
npm run build
```
This compiles the application and optimizes assets for deployment.
