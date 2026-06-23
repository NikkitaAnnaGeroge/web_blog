import React from "react";
import { Metadata } from "next";
import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { getQueryClient } from "@/app/getQueryClient";
import { fetchPostDetails, fetchPosts } from "@/lib/api";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PostDetailClient from "@/components/PostDetailClient";
import PostCard from "@/components/PostCard";
import { Sparkles } from "lucide-react";
import { BlogPost } from "@/lib/mockData";

type Params = Promise<{ id: string }>;

interface PostPageProps {
  params: Params;
}

// Generate dynamic SEO tags per blog post
export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const post = await fetchPostDetails(id);
    return {
      title: `${post.title} // AuraBlog`,
      description: post.excerpt,
      openGraph: {
        title: `${post.title} // AuraBlog`,
        description: post.excerpt,
        images: [
          {
            url: post.coverImage,
            width: 1200,
            height: 630,
            alt: post.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${post.title} // AuraBlog`,
        description: post.excerpt,
        images: [post.coverImage],
      },
    };
  } catch {
    return {
      title: "Article Not Found // AuraBlog",
      description: "This article does not exist or has been removed.",
    };
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const queryClient = getQueryClient();

  // 1. Prefetch post details on the server
  await queryClient.prefetchQuery({
    queryKey: ["post", id],
    queryFn: () => fetchPostDetails(id),
  });

  // 2. Fetch related posts of the same category
  let postDetails;
  let relatedPosts: BlogPost[] = [];
  try {
    postDetails = await fetchPostDetails(id);
    const categoryPosts = await fetchPosts(undefined, postDetails.category);
    // Filter out the current post and limit to 3 items
    relatedPosts = categoryPosts.filter((p) => p.id !== id).slice(0, 3);
  } catch (error) {
    console.error("Failed to load details/related articles on server:", error);
  }

  return (
    <>
      <Header />
      
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Main Hydrated Client Detail Container */}
        <HydrationBoundary state={dehydrate(queryClient)}>
          <PostDetailClient postId={id} />
        </HydrationBoundary>

        {/* Related Posts Section */}
        {relatedPosts.length > 0 && (
          <section className="mt-20 border-t border-glass-border/40 pt-16">
            <div className="flex items-center space-x-2 mb-8">
              <Sparkles className="w-5 h-5 text-brand-primary" />
              <h2 className="font-display font-extrabold text-2xl text-text-title">
                Related Articles
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <PostCard key={relatedPost.id} post={relatedPost} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}
