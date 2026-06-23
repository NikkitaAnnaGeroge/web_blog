export interface Comment {
  id: string;
  name: string;
  avatar: string;
  date: string;
  content: string;
}

export interface Author {
  name: string;
  role: string;
  avatar: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  views: number;
  likes: number;
  author: Author;
  comments: Comment[];
}

const posts: BlogPost[] = [
  {
    id: "1",
    title: "Deep Dive: How the New React Compiler Changes the Game",
    excerpt: "React 19 introduces the React Compiler, eliminating the need for manual memoization with useMemo and useCallback. Let's explore how it works under the hood.",
    content: `
      <p>For years, React developers have spent countless hours optimizing render performance. We've littered our codebases with <code>useMemo</code> and <code>useCallback</code>, often guessing where bottlenecks lie rather than measuring them. But the landscape has shifted. With the release of React 19 and the new <strong>React Compiler</strong> (formerly React Forget), the way we optimize applications has changed forever.</p>
      
      <h3>The Memoization Tax</h3>
      <p>Before React Compiler, React relied on developer hints to prevent unnecessary re-renders. If a component's props didn't change, we could wrap it in <code>React.memo</code>. If a function or object was recreated on every render, we had to wrap them in <code>useCallback</code> or <code>useMemo</code>. This created a few major problems:</p>
      <ul>
        <li><strong>Cognitive Overhead:</strong> Developers had to constantly decide whether an optimization was worth it.</li>
        <li><strong>Brittle Code:</strong> A single missing dependency in a hook array could break memoization or cause stale state bugs.</li>
        <li><strong>Boilerplate:</strong> Code became harder to read and maintain due to nested dependency arrays and wrapping wrappers.</li>
      </ul>

      <h3>Enter the React Compiler</h3>
      <p>The React Compiler is a build-time tool (implemented as a Babel/Vite/Rspack plugin) that automatically optimizes your code. Instead of React relying on you to specify when a value shouldn't be recalculated, the compiler analyzes your Javascript code and inserts memoization logic at the abstract syntax tree (AST) level.</p>
      <p>It acts like a highly sophisticated compiler that understands the rules of React. It knows that React components should be pure and that props are immutable inputs. Using this knowledge, it builds a dependency graph of every expression in your component and caches them automatically.</p>

      <blockquote>
        "The React Compiler represents a shift from developer-managed optimization to framework-managed optimization. Just like modern garbage collectors freed us from manual memory management, React Compiler frees us from manual rendering management."
      </blockquote>

      <h3>How it Works Under the Hood</h3>
      <p>The compiler does something called <strong>Semantic Analysis</strong>. It converts your React code into an intermediate representation (IR) and applies standard compiler optimizations:</p>
      <ol>
        <li><strong>Data Flow Analysis:</strong> It traces where values are created, mutated, and passed down.</li>
        <li><strong>Pruning React-specific hooks:</strong> It identifies code patterns using <code>useMemo</code> and <code>useCallback</code> and simplifies them. If you already have manual optimizations, the compiler will respect them, but they are no longer necessary.</li>
        <li><strong>Code Generation:</strong> It outputs highly optimized JS that caches JSX elements, hook returns, and array/object allocations.</li>
      </ol>

      <p>Let's look at a simple example. Previously, you might write:</p>
      <pre><code>const sortedList = useMemo(() => {
  return items.sort((a, b) => b.score - a.score);
}, [items]);</code></pre>
      <p>With the React Compiler, you write pure JavaScript:</p>
      <pre><code>const sortedList = items.sort((a, b) => b.score - a.score);</code></pre>
      <p>The compiler automatically ensures that <code>sortedList</code> is only recalculated when <code>items</code> changes. It's cleaner, safer, and faster.</p>

      <h3>Is manual optimization dead?</h3>
      <p>For 95% of use cases, yes. The compiler handles component rendering, prop passing, and hook calculations with extreme efficiency. However, you still need to focus on designing clean component trees, optimizing context usage, and using state keys wisely. The compiler optimizes <em>how</em> React renders, not <em>what</em> it renders.</p>
      <p>By automating the most tedious part of React performance, the React Compiler lets developers focus on what matters most: building amazing user experiences.</p>
    `,
    coverImage: "/images/posts/react-compiler.png",
    category: "Tech",
    tags: ["React", "JavaScript", "Web Dev"],
    date: "2026-06-20T08:00:00.000Z",
    readTime: "6 min read",
    views: 1245,
    likes: 88,
    author: {
      name: "Sarah Jenkins",
      role: "Lead Frontend Architect",
      avatar: "/images/authors/sarah.png"
    },
    comments: [
      {
        id: "c1",
        name: "Alex Rivera",
        avatar: "/images/authors/sarah.png", // Reusing avatar image since they are identical files
        date: "2026-06-21T09:30:00.000Z",
        content: "This is a great summary! I was skeptical at first, but after playing with the compiler, I can see how much boilerplate it cleans up."
      },
      {
        id: "c2",
        name: "Marcus Chen",
        avatar: "/images/authors/marcus.png",
        date: "2026-06-22T14:15:00.000Z",
        content: "Does the compiler handle custom hooks as well, or only native React hooks?"
      }
    ]
  },
  {
    id: "2",
    title: "Mastering Tailwind CSS v4: What's New and Why it Matters",
    excerpt: "Tailwind CSS v4.0 is a ground-up rewrite introducing a new high-performance engine, native CSS cascade layers, and zero-config setup. Here is how to upgrade.",
    content: `
      <p>Tailwind CSS v4.0 has officially arrived, and it's not just a minor update—it's a complete rewrite designed for the modern web. Built from scratch with a brand new Rust engine, Tailwind v4 is up to 10x faster, fully embraces native CSS variables, and simplifies configuration by moving everything into your CSS file.</p>

      <h3>Goodbye, tailwind.config.js</h3>
      <p>One of the most radical changes in Tailwind v4 is the removal of the <code>tailwind.config.js</code> file. In previous versions, configuring colors, fonts, and breakpoints meant writing Javascript configurations. In v4, the configuration is written entirely in native CSS using the new <code>@theme</code> directive.</p>
      <p>This is what configuring a custom color looks like in Tailwind v4:</p>
      <pre><code>@import "tailwindcss";

@theme {
  --color-brand-primary: #6366f1;
  --color-brand-accent: #f43f5e;
  --font-display: "Outfit", sans-serif;
}</code></pre>
      <p>Tailwind automatically compiles these custom properties into utility classes (like <code>text-brand-primary</code> and <code>font-display</code>) and exposes them as standard CSS custom variables (like <code>var(--color-brand-primary)</code>) for you to use elsewhere in your stylesheets.</p>

      <h3>Performance: 10x Faster Build Times</h3>
      <p>The core compiler of Tailwind has been rewritten in Rust. Instead of parsing files using JavaScript-based PostCSS plugins, the new engine performs static analysis on your project files at blazing speeds. In large codebases, build times can drop from seconds to milliseconds, making the hot-module reloading (HMR) experience feel virtually instantaneous.</p>

      <h3>First-Class CSS Cascade Layers</h3>
      <p>Tailwind v4 fully supports native CSS cascade layers (<code>@layer</code>). This ensures that base styles, components, and utilities are compiled into their respective layers, resolving specificity issues that frequently plagued developers when combining custom CSS with Tailwind utilities.</p>
      <p>Now, custom base styles are written as:</p>
      <pre><code>@layer base {
  body {
    background-color: var(--color-slate-950);
    color: var(--color-slate-50);
  }
}</code></pre>

      <h3>Other Key Improvements</h3>
      <ul>
        <li><strong>Automatic Content Detection:</strong> You no longer need to configure a <code>content</code> array specifying where your HTML/JS files live. Tailwind automatically detects which source files contain classes in your project.</li>
        <li><strong>Built-in Container Queries:</strong> Tailwind v4 now supports container query utility classes natively (e.g., <code>@md:grid-cols-2</code>) without needing an external plugin.</li>
        <li><strong>Expanded Color Palette:</strong> The default color palette has been refined and expanded with modern, wide-gamut HSL adjustments.</li>
      </ul>

      <h3>Should You Upgrade?</h3>
      <p>Yes. The performance improvement alone makes it worth it, but the transition to CSS-first configuration makes your codebase significantly cleaner and more aligned with the direction of the modern CSS specification. If you are starting a new Next.js project, Tailwind v4 is the logical and future-proof choice.</p>
    `,
    coverImage: "/images/posts/tailwind-v4.png",
    category: "Design",
    tags: ["Tailwind", "CSS", "UI Design"],
    date: "2026-06-18T10:15:00.000Z",
    readTime: "5 min read",
    views: 932,
    likes: 72,
    author: {
      name: "Marcus Chen",
      role: "Lead UI Engineer",
      avatar: "/images/authors/marcus.png"
    },
    comments: [
      {
        id: "c3",
        name: "Sarah Jenkins",
        avatar: "/images/authors/sarah.png",
        date: "2026-06-19T11:00:00.000Z",
        content: "The CSS-only config is a dream come true. No more jumping between config files and stylesheet files!"
      }
    ]
  },
  {
    id: "3",
    title: "The Art of Typography in Minimalist Web Interfaces",
    excerpt: "Typography is not just about choosing fonts; it's about hierarchy, line-heights, contrast, and layout. Let's learn how to design type scales that breathe.",
    content: `
      <p>In minimalist web design, where decorative elements are stripped away, typography becomes the layout. It carries the brand, establishes structure, and governs the user's reading experience. When done correctly, minimalist typography looks effortless; when done poorly, it looks unfinished.</p>

      <h3>The Core Principle: Rhythm and Scale</h3>
      <p>A successful typographic system relies on a consistent <strong>type scale</strong>. Rather than choosing font sizes at random, you should use a mathematical ratio (like the Perfect Fifth or Major Third) to define your headings and paragraph sizes. This creates a natural visual rhythm that feels cohesive to the eye.</p>
      
      <p>For example, a typical Major Third scale looks like this:</p>
      <ul>
        <li>Base (Body): 16px (1rem)</li>
        <li>Small text: 12.8px (0.8rem)</li>
        <li>H3 / Large body: 20px (1.25rem)</li>
        <li>H2 / Subheadings: 25px (1.56rem)</li>
        <li>H1 / Page Titles: 31.25px (1.95rem)</li>
        <li>Hero display: 39px (2.44rem)</li>
      </ul>

      <h3>Line Height and Line Length (Measure)</h3>
      <p>Two of the most common typography mistakes in web development are line lengths that are too wide and line heights that are too cramped.</p>
      <p><strong>The Measure (Line Length):</strong> The optimal line length for comfortable reading is between 45 and 75 characters per line (including spaces). Anything wider forces the eye to travel too far, making it easy to lose your place. Anything narrower breaks up flow and forces too many hyphenations or line wraps. In CSS, you can restrict this using <code>max-w-prose</code> or <code>max-width: 65ch</code>.</p>
      <p><strong>Line Height (Leading):</strong> For body copy, a line-height of 1.5 to 1.625 is ideal. Headings, which are larger, should have a tighter line height of 1.15 to 1.25, because large text needs less vertical spacing relative to its size to look cohesive.</p>

      <h3>Micro-Contrast and Hierarchy</h3>
      <p>Minimalism doesn't mean boring. You can create strong hierarchy through weight and color contrast rather than size alone:</p>
      <ul>
        <li>Combine a bold display font (like <em>Outfit</em> or <em>Playfair Display</em>) with a highly legible sans-serif body font (like <em>Inter</em> or <em>Plus Jakarta Sans</em>).</li>
        <li>Use lighter font weights with larger sizes, and medium/semibold weights with smaller sizes.</li>
        <li>Differentiate elements using color hierarchy: use pure white or dark slate for headings, muted gray for body copy, and soft borders to separate sections.</li>
      </ul>

      <blockquote>
        "Typography is the detail that transforms a template into a brand. It is the voice of your content when read silently."
      </blockquote>

      <h3>Whitespace is Typography</h3>
      <p>In minimalist layouts, whitespace is not empty space; it is active space. It gives your type room to breathe. Increase your margin-bottoms on headings, add padding around articles, and let the page flow. Remember: the more space you leave around an element, the more importance the reader attributes to it.</p>
    `,
    coverImage: "/images/posts/typography.png",
    category: "Design",
    tags: ["Typography", "Design System", "Minimalism"],
    date: "2026-06-15T09:00:00.000Z",
    readTime: "4 min read",
    views: 742,
    likes: 64,
    author: {
      name: "Elena Rostova",
      role: "Visual Design Lead",
      avatar: "/images/authors/elena.png"
    },
    comments: [
      {
        id: "c4",
        name: "David Kim",
        avatar: "/images/authors/david.png",
        date: "2026-06-16T10:30:00.000Z",
        content: "The 65ch rule completely changed how I build layout columns. Reading is so much easier on the eyes now."
      }
    ]
  },
  {
    id: "4",
    title: "Why Focus is the Ultimate Developer Skill in the AI Era",
    excerpt: "As AI coding assistants write code faster than ever, the programmer's value shifts from syntax mastery to system design and deep focus. Let's analyze how to cultivate it.",
    content: `
      <p>We are living in an era of unprecedented code velocity. Tools like GitHub Copilot, Gemini, and agentic AI systems can generate boilerplate, write tests, and draft algorithms in seconds. For developers, this raises an existential question: if the machine can write code, what is my job?</p>
      
      <p>The answer lies not in how fast you type, but in <strong>how deeply you think</strong>. As syntax generation becomes commoditized, the developer's core value shifts to system design, edge case analysis, security auditing, and above all, deep focus.</p>

      <h3>The Distraction-Economy Loop</h3>
      <p>Modern developers are bombarded with interruptions: Slack pings, system alerts, social media, and the constant stream of new developer tools and frameworks. According to research, it takes an average of 23 minutes to refocus after a single interruption. If you get interrupted three or four times a day, you have effectively lost your productive capacity for that day.</p>
      <p>AI tools can actually worsen this if we aren't careful. By providing instant solutions, they encourage a high-frequency, shallow working style where we accept code snippets without fully understanding their architectural implications.</p>

      <h3>The Concept of 'Deep Work'</h3>
      <p>Cal Newport, author of <em>Deep Work</em>, defines it as: "Professional activities performed in a state of distraction-free concentration that push your cognitive capabilities to their limit."</p>
      <p>In software engineering, deep work is required for:</p>
      <ul>
        <li>Designing complex database schemas and system integrations.</li>
        <li>Debugging intricate memory leaks or race conditions.</li>
        <li>Reviewing pull requests to ensure long-term architectural stability.</li>
      </ul>

      <h3>Cultivating the Focus Muscle</h3>
      <p>How do we reclaim our focus in a hyper-connected environment? Here are three actionable strategies that work for software engineers:</p>

      <h4>1. The 90-Minute Timeblock</h4>
      <p>Research shows that human focus operates on ultradian rhythms, peaking and depleting in roughly 90-minute cycles. Block out one or two 90-minute sessions per day on your calendar. During these blocks, close Slack, put your phone in another room, and close all browser tabs unrelated to your current ticket.</p>

      <h4>2. Externalize Boilerplate to AI, Internalize Architecture</h4>
      <p>Use AI tools to handle tasks that require low cognitive depth: generating basic fetch functions, writing simple regex patterns, or translating JSON schemas. This frees up your mental energy to focus on the high-level logic, security implications, and design patterns. Never check in AI-generated code you cannot explain line-by-line.</p>

      <h4>3. Monotasking over Multitasking</h4>
      <p>Multitasking is a myth; what you are actually doing is "context switching," which incurs a cognitive tax. Use task lists (like a local <code>task.md</code>) to focus on exactly one thing at a time. When working on a task, do not open other issues or respond to emails. Finish it, verify it, and then check it off.</p>

      <h3>Conclusion</h3>
      <p>The future belongs not to the programmer who can write the most lines of code, but to the programmer who understands the system deeply, integrates pieces cleanly, and maintains the focus required to solve hard problems. Make focus your superpower.</p>
    `,
    coverImage: "/images/posts/focus.png",
    category: "Productivity",
    tags: ["Productivity", "Career", "AI"],
    date: "2026-06-12T14:30:00.000Z",
    readTime: "7 min read",
    views: 1542,
    likes: 112,
    author: {
      name: "David Kim",
      role: "Software Engineering Coach",
      avatar: "/images/authors/david.png"
    },
    comments: [
      {
        id: "c5",
        name: "Elena Rostova",
        avatar: "/images/authors/elena.png",
        date: "2026-06-13T16:00:00.000Z",
        content: "This hit home. Close Slack, put the phone away. Simple advice, but incredibly hard to execute consistently."
      },
      {
        id: "c6",
        name: "Alex Rivera",
        avatar: "/images/authors/sarah.png",
        date: "2026-06-14T09:45:00.000Z",
        content: "I've started scheduling focus time in my calendar. My team knows that if my calendar is blocked, I won't respond to Slack. It's been a game changer."
      }
    ]
  },
  {
    id: "5",
    title: "Building a Scalable Design System for Next-Gen Startups",
    excerpt: "Why standard components library isn't enough anymore. Learn how to map design tokens, create semantic themes, and build components that adapt.",
    content: `
      <p>Many startups make the mistake of thinking that installing an off-the-shelf component library (like Tailwind UI, Shadcn, or MUI) means they have a design system. It doesn't. A design system is a shared language between product design, engineering, and product management. It's a single source of truth that dictates how a brand looks, behaves, and communicates.</p>

      <h3>Design Tokens: The Atomic Layer</h3>
      <p>The foundation of any design system is its <strong>design tokens</strong>. These are the key-value pairs that represent visual decisions: colors, typography sizes, spacing increments, border radii, shadow weights, and animation speeds.</p>
      <p>In CSS, these tokens should be defined as design properties. By defining them globally, you ensure that changing a brand color doesn't require search-and-replacing hex codes in a hundred different files. Instead, you modify a single CSS variable.</p>

      <h3>Semantic Naming vs. Presentational Naming</h3>
      <p>One of the biggest mistakes in token naming is using presentational names. For example, naming a token <code>--color-blue-500</code>. What happens if the brand changes to green? You end up with <code>--color-blue-500: #10b981;</code> (a green value), which is incredibly confusing.</p>
      <p>Instead, use semantic naming that describes the *role* of the token:</p>
      <ul>
        <li><strong>Presentational:</strong> <code>--color-blue-500</code></li>
        <li><strong>Semantic:</strong> <code>--color-bg-primary</code>, <code>--color-text-body</code>, <code>--color-border-interactive</code>, <code>--color-accent-solid</code></li>
      </ul>
      <p>This allows you to change the underlying theme (for example, switching from light mode to dark mode, or rebranding entirely) simply by mapping different color values to the same semantic tokens.</p>

      <h3>The Component Spectrum</h3>
      <p>When building components, structure them into layers of complexity:</p>
      <ol>
        <li><strong>Atoms:</strong> The smallest, indivisible building blocks (e.g., Buttons, Inputs, Badges, Icons). They shouldn't contain business logic.</li>
        <li><strong>Molecules:</strong> Combinations of atoms working together (e.g., Search bar, Card layouts, Accordion rows).</li>
        <li><strong>Organisms:</strong> Complex components that manage layout or fetch data (e.g., Header nav, Post comment section, Sidebar navigation).</li>
      </ol>

      <blockquote>
        "A design system is a product. It needs documentation, a roadmap, version control, and a dedicated maintainer (even if it's just a developer's 10% time)."
      </blockquote>

      <h3>How to Get Started</h3>
      <p>Don't build everything at once. Start by auditing your existing codebase. Identify all the font sizes, button styles, and colors you are currently using. Standardize them into a single file of design tokens, apply them to your primary UI elements, and expand the system organically as new features are built.</p>
    `,
    coverImage: "/images/posts/design-system.png",
    category: "Design",
    tags: ["Design System", "Figma", "UI/UX"],
    date: "2026-06-08T11:00:00.000Z",
    readTime: "5 min read",
    views: 689,
    likes: 58,
    author: {
      name: "Elena Rostova",
      role: "Visual Design Lead",
      avatar: "/images/authors/elena.png"
    },
    comments: [
      {
        id: "c7",
        name: "Marcus Chen",
        avatar: "/images/authors/marcus.png",
        date: "2026-06-09T10:15:00.000Z",
        content: "Semantic naming makes dark mode implementation trivial. If you name it --color-bg-primary, you just change the value in the media query."
      }
    ]
  }
];

export function getPosts(search?: string, category?: string): BlogPost[] {
  let filtered = [...posts];

  if (category && category.toLowerCase() !== "all") {
    filtered = filtered.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(s) ||
        p.excerpt.toLowerCase().includes(s) ||
        p.tags.some((t) => t.toLowerCase().includes(s))
    );
  }

  // Sort by date descending
  return filtered.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getPostById(id: string): BlogPost | undefined {
  return posts.find((p) => p.id === id);
}

export function addComment(postId: string, comment: Omit<Comment, "id" | "date" | "avatar">): Comment | null {
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;

  const newComment: Comment = {
    id: `c_${Date.now()}`,
    name: comment.name,
    avatar: "/images/authors/visitor.png", // Default guest avatar
    date: new Date().toISOString(),
    content: comment.content,
  };

  post.comments = [newComment, ...post.comments];
  return newComment;
}

export function toggleLike(postId: string): { likes: number; liked: boolean } | null {
  const post = posts.find((p) => p.id === postId);
  if (!post) return null;

  post.likes += 1;
  return { likes: post.likes, liked: true };
}
