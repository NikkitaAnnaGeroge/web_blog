"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchPostDetails, addCommentAction, toggleLikeAction } from "@/lib/api";
import { Calendar, Clock, MessageSquare, ArrowLeft, Copy, Check, Heart } from "lucide-react";
import { motion } from "framer-motion";

interface PostDetailClientProps {
  postId: string;
}

export default function PostDetailClient({ postId }: PostDetailClientProps) {
  const queryClient = useQueryClient();
  const [commentName, setCommentName] = useState("");
  const [commentContent, setCommentContent] = useState("");
  const [copied, setCopied] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  // Load liked status from localStorage on mount
  useEffect(() => {
    const likedPosts = JSON.parse(localStorage.getItem("liked_posts") || "[]");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsLiked(likedPosts.includes(postId));
  }, [postId]);

  // Fetch post details using TanStack Query
  const { data: post, isLoading, error } = useQuery({
    queryKey: ["post", postId],
    queryFn: () => fetchPostDetails(postId),
  });

  // Mutation for adding comments
  const addCommentMutation = useMutation({
    mutationFn: (commentData: { name: string; content: string }) =>
      addCommentAction(postId, commentData),
    onSuccess: () => {
      // Invalidate query to fetch fresh post data with new comment
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      setCommentName("");
      setCommentContent("");
    },
  });

  // Mutation for toggling likes
  const likeMutation = useMutation({
    mutationFn: () => toggleLikeAction(postId),
    onSuccess: () => {
      // Update local storage
      const likedPosts = JSON.parse(localStorage.getItem("liked_posts") || "[]");
      if (isLiked) {
        // Mock API increases it by default on patch, but client side we handle it
        const index = likedPosts.indexOf(postId);
        if (index > -1) likedPosts.splice(index, 1);
        localStorage.setItem("liked_posts", JSON.stringify(likedPosts));
        setIsLiked(false);
      } else {
        likedPosts.push(postId);
        localStorage.setItem("liked_posts", JSON.stringify(likedPosts));
        setIsLiked(true);
      }
      // Revalidate queries
      queryClient.invalidateQueries({ queryKey: ["post", postId] });
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    },
  });

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentContent.trim()) return;
    addCommentMutation.mutate({ name: commentName, content: commentContent });
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-3">
        <div className="w-10 h-10 border-4 border-brand-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm text-text-muted font-medium">Hydrating article layout...</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="text-center py-24 max-w-md mx-auto card-glass rounded-2xl p-8">
        <h2 className="font-display font-bold text-lg text-text-title mb-2">Failed to load article</h2>
        <p className="text-sm text-text-muted mb-6">
          The article you are looking for does not exist or an error occurred while downloading it.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-primary/90 text-sm font-semibold text-white transition-all shadow-md shadow-brand-primary/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
        </Link>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="relative">
      {/* Back button */}
      <Link
        href="/"
        className="inline-flex items-center text-sm font-semibold text-text-muted hover:text-brand-primary mb-8 transition-colors group cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 mr-2 transform group-hover:-translate-x-1 transition-transform" />
        Back to articles
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Floating Interactions Sidebar */}
        <aside className="lg:col-span-1 lg:sticky lg:top-28 flex lg:flex-col justify-start items-center gap-4 py-2 border-b lg:border-b-0 lg:border-r border-glass-border/40 pb-6 lg:pb-0 lg:pr-6">
          {/* Like Button */}
          <button
            onClick={() => likeMutation.mutate()}
            aria-label="Like post"
            className={`p-3 rounded-full border transition-all duration-200 cursor-pointer flex items-center justify-center ${
              isLiked
                ? "bg-rose-500/10 border-rose-500 text-rose-500 hover:bg-rose-500/20"
                : "border-glass-border hover:border-rose-400 hover:text-rose-500 text-text-muted hover:bg-slate-100 dark:hover:bg-slate-800/50"
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-rose-500" : ""}`} />
          </button>
          <span className="text-xs font-bold text-text-title -mt-2 lg:mb-4">{post.likes}</span>

          {/* Copy Link Button */}
          <button
            onClick={handleCopyLink}
            aria-label="Copy article link"
            className={`p-3 rounded-full border transition-all duration-200 cursor-pointer flex items-center justify-center border-glass-border text-text-muted hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-brand-primary hover:border-brand-primary/50`}
          >
            {copied ? <Check className="w-5 h-5 text-emerald-500" /> : <Copy className="w-5 h-5" />}
          </button>
          <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted -mt-2">
            {copied ? "Copied" : "Share"}
          </span>
        </aside>

        {/* Center/Right Content Area */}
        <article className="lg:col-span-11 space-y-8">
          {/* Article Header */}
          <div className="space-y-4">
            <span className="text-xs font-bold px-3 py-1 rounded-lg border border-brand-primary/20 bg-brand-primary/5 text-brand-primary uppercase tracking-wider">
              {post.category}
            </span>
            <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl text-text-title tracking-tight leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted pt-2 border-b border-glass-border/30 pb-6">
              <div className="flex items-center space-x-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="w-8 h-8 rounded-full border border-glass-border object-cover bg-slate-200"
                />
                <div>
                  <span className="font-bold text-text-title text-xs block">{post.author.name}</span>
                  <span className="text-[10px] text-text-muted block -mt-0.5">{post.author.role}</span>
                </div>
              </div>
              <div className="flex items-center space-x-1.5">
                <Calendar className="w-4 h-4" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>

          {/* Featured Image */}
          <div className="relative rounded-3xl overflow-hidden aspect-video bg-slate-900 shadow-md">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={post.coverImage} alt={post.title} className="w-full h-full object-cover" />
          </div>

          {/* Article Body Content */}
          <div
            className="prose prose-slate dark:prose-invert max-w-none md:prose-lg leading-relaxed pt-4
              prose-headings:font-display prose-headings:font-extrabold prose-headings:text-text-title
              prose-p:text-text-muted prose-p:text-base prose-p:leading-8
              prose-strong:text-text-title prose-strong:font-bold
              prose-code:text-brand-accent prose-code:bg-slate-100 dark:prose-code:bg-slate-800/60 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-xs prose-code:before:content-none prose-code:after:content-none
              prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-800 prose-pre:rounded-2xl
              prose-li:text-text-muted
              prose-blockquote:border-l-4 prose-blockquote:border-brand-primary prose-blockquote:italic prose-blockquote:text-text-muted prose-blockquote:bg-slate-50 dark:prose-blockquote:bg-slate-900/30 prose-blockquote:py-2 prose-blockquote:px-5 prose-blockquote:rounded-r-xl"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Article Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-8 border-t border-glass-border/40">
            <span className="text-xs font-bold text-text-muted uppercase tracking-wider mr-2">Tags:</span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-text-muted border border-slate-200 dark:border-slate-700/50"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Interactive Comments Section */}
          <section className="pt-12 border-t border-glass-border/40 space-y-8">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-6 h-6 text-brand-primary" />
              <h2 className="font-display font-extrabold text-2xl text-text-title">
                Comments ({post.comments.length})
              </h2>
            </div>

            {/* Comment Form */}
            <form onSubmit={handleCommentSubmit} className="card-glass p-6 sm:p-8 rounded-2xl space-y-4">
              <h3 className="font-display font-bold text-lg text-text-title mb-1">
                Join the discussion
              </h3>
              <p className="text-xs text-text-muted leading-relaxed">
                Your email address will not be published. Required fields are marked *
              </p>
              
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label htmlFor="name-input" className="block text-xs font-bold uppercase tracking-wider text-text-title mb-2">
                    Name *
                  </label>
                  <input
                    id="name-input"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={commentName}
                    onChange={(e) => setCommentName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-glass-border/80 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 text-foreground transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="comment-input" className="block text-xs font-bold uppercase tracking-wider text-text-title mb-2">
                    Comment *
                  </label>
                  <textarea
                    id="comment-input"
                    required
                    rows={4}
                    placeholder="Write your thoughts..."
                    value={commentContent}
                    onChange={(e) => setCommentContent(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-glass-border/80 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 text-foreground transition-all"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  disabled={addCommentMutation.isPending}
                  className="px-6 py-2.5 rounded-xl bg-brand-primary hover:bg-brand-primary/95 text-white font-semibold text-sm transition-all shadow-md shadow-brand-primary/10 flex items-center cursor-pointer disabled:opacity-75"
                >
                  {addCommentMutation.isPending ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                      Posting...
                    </>
                  ) : (
                    "Post Comment"
                  )}
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-6">
              {post.comments.length > 0 ? (
                post.comments.map((comment) => {
                  const commDate = new Date(comment.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  });
                  return (
                    <motion.div
                      key={comment.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-5 rounded-2xl border border-glass-border/50 bg-slate-50/40 dark:bg-slate-900/10 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={comment.avatar}
                            alt={comment.name}
                            className="w-8 h-8 rounded-full border border-glass-border object-cover bg-slate-200"
                          />
                          <div>
                            <span className="block text-xs font-bold text-text-title">
                              {comment.name}
                            </span>
                            <span className="block text-[10px] text-text-muted">
                              {commDate}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-text-muted leading-relaxed pl-1">
                        {comment.content}
                      </p>
                    </motion.div>
                  );
                })
              ) : (
                <div className="text-center py-8 text-sm text-text-muted">
                  No comments yet. Be the first to share your thoughts!
                </div>
              )}
            </div>
          </section>
        </article>
      </div>
    </div>
  );
}
