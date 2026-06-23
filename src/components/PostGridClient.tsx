"use client";

import React, { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchPosts } from "@/lib/api";
import PostCard from "./PostCard";
import { Search, X, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = ["All", "Tech", "Design", "Productivity"];

export default function PostGridClient() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Debounce search term to prevent excessive API requests on typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(search);
    }, 250);
    return () => clearTimeout(handler);
  }, [search]);

  // Global keyboard listener to focus search on '/' press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Fetch data using React Query
  const { data: posts = [], isLoading, isFetching } = useQuery({
    queryKey: ["posts", debouncedSearch, selectedCategory],
    queryFn: () => fetchPosts(debouncedSearch, selectedCategory),
    placeholderData: (prev) => prev, // Keeps old data during background fetches
  });

  return (
    <section id="posts" className="py-12 scroll-mt-24">
      {/* Search and Filters Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
        {/* Categories */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer border ${
                  isActive
                    ? "bg-brand-primary text-white border-brand-primary shadow-lg shadow-brand-primary/10"
                    : "bg-white dark:bg-slate-900 text-text-muted border-glass-border hover:border-text-muted/30 hover:text-text-title"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div className="relative w-full md:max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-text-muted">
            {isFetching ? (
              <Loader2 className="w-4.5 h-4.5 animate-spin text-brand-primary" />
            ) : (
              <Search className="w-4.5 h-4.5" />
            )}
          </div>
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search articles by title, tag, or excerpt... (Press '/')"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-glass-border/80 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-brand-primary/50 text-foreground transition-all placeholder:text-text-muted/70 shadow-sm"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-text-muted hover:text-text-title cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          )}
        </div>
      </div>

      {/* Blog Cards Grid */}
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-3">
          <Loader2 className="w-10 h-10 animate-spin text-brand-primary" />
          <p className="text-sm text-text-muted font-medium">Fetching curated articles...</p>
        </div>
      ) : posts.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {posts.map((post, idx) => (
              <motion.div
                key={post.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
              >
                <PostCard post={post} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 card-glass rounded-2xl p-8"
        >
          <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mx-auto mb-4 text-text-muted">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-lg text-text-title mb-1">
            No articles found
          </h3>
          <p className="text-sm text-text-muted max-w-sm mx-auto">
            We couldn&apos;t find any articles matching &quot;{search}&quot; in {selectedCategory}. Try broadening your keywords.
          </p>
        </motion.div>
      )}
    </section>
  );
}
