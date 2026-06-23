"use client";

import React from "react";
import Link from "next/link";
import { BlogPost } from "@/lib/mockData";
import { Calendar, Clock, Eye, ThumbsUp } from "lucide-react";

interface PostCardProps {
  post: BlogPost;
}

const categoryColors: Record<string, { badge: string; text: string }> = {
  tech: {
    badge: "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/30",
    text: "text-blue-500",
  },
  design: {
    badge: "bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-900/30",
    text: "text-purple-500",
  },
  productivity: {
    badge: "bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/30",
    text: "text-amber-500",
  },
  default: {
    badge: "bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800",
    text: "text-slate-500",
  },
};

export default function PostCard({ post }: PostCardProps) {
  const catKey = post.category.toLowerCase();
  const themeColors = categoryColors[catKey] || categoryColors.default;

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <article className="group card-glass rounded-2xl overflow-hidden flex flex-col hover:-translate-y-1.5 transition-all duration-300">
      {/* Cover Image Container */}
      <Link href={`/posts/${post.id}`} className="block overflow-hidden relative aspect-video bg-slate-900">
        <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-slate-950/0 transition-colors z-10" />
        {/* Fallback pattern / color if coverImage is not loaded, but we'll feed a local path */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.coverImage}
          alt={post.title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </Link>

      {/* Content Area */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          {/* Metadata Row */}
          <div className="flex items-center justify-between">
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-lg border uppercase tracking-wider ${themeColors.badge}`}
            >
              {post.category}
            </span>
            <div className="flex items-center text-xs text-text-muted space-x-3">
              <div className="flex items-center space-x-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>{formattedDate}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readTime}</span>
              </div>
            </div>
          </div>

          {/* Title */}
          <h2 className="font-display font-bold text-xl text-text-title group-hover:text-brand-primary transition-colors leading-tight">
            <Link href={`/posts/${post.id}`} className="hover:underline">
              {post.title}
            </Link>
          </h2>

          {/* Excerpt */}
          <p className="text-sm text-text-muted line-clamp-3 leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        {/* Card Footer */}
        <div className="border-t border-glass-border/40 mt-6 pt-5 flex items-center justify-between">
          {/* Author Details */}
          <div className="flex items-center space-x-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-8 h-8 rounded-full border border-glass-border/50 object-cover bg-slate-200"
            />
            <div>
              <span className="block text-xs font-bold text-text-title">
                {post.author.name}
              </span>
              <span className="block text-[10px] text-text-muted">
                {post.author.role}
              </span>
            </div>
          </div>

          {/* Interactions */}
          <div className="flex items-center space-x-3 text-xs text-text-muted font-medium">
            <div className="flex items-center space-x-1">
              <Eye className="w-3.5 h-3.5" />
              <span>{post.views}</span>
            </div>
            <div className="flex items-center space-x-1">
              <ThumbsUp className="w-3.5 h-3.5" />
              <span>{post.likes}</span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
