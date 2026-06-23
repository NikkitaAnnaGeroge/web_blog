import React from "react";
import Link from "next/link";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "./getQueryClient";
import { fetchPosts } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PostGridClient from "@/components/PostGridClient";
import { ArrowRight, Clock } from "lucide-react";

export const revalidate = 60; // Revalidate page every 60 seconds (ISR / SSR hybrid)

export default async function Home() {
  const queryClient = getQueryClient();

  // Prefetch data on the server side
  await queryClient.prefetchQuery({
    queryKey: ["posts", "", "All"],
    queryFn: () => fetchPosts(),
  });

  // Get the featured post (latest post) for the Hero section
  const allPosts = await fetchPosts();
  const featuredPost = allPosts[0]; // The list is sorted by date descending in our mock DB

  return (
    <>
      <Header />
      
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section: Featured Post */}
        {featuredPost && (
          <section className="mb-16">
            <div className="relative rounded-3xl overflow-hidden card-glass grid grid-cols-1 lg:grid-cols-12 gap-0 lg:min-h-[460px]">
              {/* Left Column: Cover Image */}
              <div className="lg:col-span-7 relative overflow-hidden bg-slate-900 group aspect-video lg:aspect-auto">
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/0 transition-colors z-10" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover transform group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>

              {/* Right Column: Post Meta & Title */}
              <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  {/* Category & Read Time */}
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-lg border border-indigo-200 dark:border-indigo-900/30 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      Featured &bull; {featuredPost.category}
                    </span>
                    <div className="flex items-center text-xs text-text-muted space-x-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h1 className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-text-title tracking-tight leading-tight hover:text-brand-primary transition-colors">
                    <Link href={`/posts/${featuredPost.id}`}>
                      {featuredPost.title}
                    </Link>
                  </h1>

                  {/* Excerpt */}
                  <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                </div>

                {/* Hero Footer */}
                <div className="border-t border-glass-border/40 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  {/* Author Profile */}
                  <div className="flex items-center space-x-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={featuredPost.author.avatar}
                      alt={featuredPost.author.name}
                      className="w-10 h-10 rounded-full border border-glass-border/60 object-cover bg-slate-200"
                    />
                    <div>
                      <span className="block text-sm font-bold text-text-title">
                        {featuredPost.author.name}
                      </span>
                      <span className="block text-[11px] text-text-muted">
                        {featuredPost.author.role}
                      </span>
                    </div>
                  </div>

                  {/* Action Link */}
                  <Link
                    href={`/posts/${featuredPost.id}`}
                    className="inline-flex items-center text-sm font-bold text-brand-primary hover:text-brand-accent transition-colors group cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 ml-1.5 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Section Header */}
        <div className="border-t border-glass-border/40 pt-12">
          <h2 className="font-display font-black text-2xl sm:text-3xl text-text-title tracking-tight mb-2">
            Explore Curated Knowledge
          </h2>
          <p className="text-sm text-text-muted max-w-lg mb-8">
            Filter articles by domain expertise or use search to find deep-dives on technical libraries, UI/UX systems, and software engineering habits.
          </p>
        </div>

        {/* Dynamic Client Post Grid with Server Hydration */}
        <HydrationBoundary state={dehydrate(queryClient)}>
          <PostGridClient />
        </HydrationBoundary>
      </main>

      <Footer />
    </>
  );
}
