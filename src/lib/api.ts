import { BlogPost, Comment } from "./mockData";

const isServer = typeof window === "undefined";

export async function fetchPosts(search?: string, category?: string): Promise<BlogPost[]> {
  if (isServer) {
    // Server-side: Import and fetch directly from our local in-memory DB
    const { getPosts } = await import("./mockData");
    return getPosts(search, category);
  } else {
    // Client-side: Make an HTTP request to our API Route
    const params = new URLSearchParams();
    if (search) params.append("search", search);
    if (category) params.append("category", category);

    const res = await fetch(`/api/posts?${params.toString()}`);
    if (!res.ok) {
      throw new Error("Failed to fetch posts");
    }
    return res.json();
  }
}

export async function fetchPostDetails(id: string): Promise<BlogPost> {
  if (isServer) {
    // Server-side: Fetch directly
    const { getPostById } = await import("./mockData");
    const post = getPostById(id);
    if (!post) {
      throw new Error("Post not found");
    }
    return post;
  } else {
    // Client-side: Fetch from API
    const res = await fetch(`/api/posts/${id}`);
    if (!res.ok) {
      throw new Error("Failed to fetch post details");
    }
    return res.json();
  }
}

export async function addCommentAction(
  postId: string,
  commentData: { name: string; content: string }
): Promise<Comment> {
  const res = await fetch(`/api/posts/${postId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(commentData),
  });

  if (!res.ok) {
    throw new Error("Failed to post comment");
  }

  return res.json();
}

export async function toggleLikeAction(
  postId: string
): Promise<{ likes: number; liked: boolean }> {
  const res = await fetch(`/api/posts/${postId}`, {
    method: "PATCH",
  });

  if (!res.ok) {
    throw new Error("Failed to update like status");
  }

  return res.json();
}
