import { NextRequest, NextResponse } from "next/server";
import { getPosts } from "@/lib/mockData";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search") || undefined;
    const category = searchParams.get("category") || undefined;

    // Simulate small network delay for realistic API behaviour
    await new Promise((resolve) => setTimeout(resolve, 300));

    const posts = getPosts(search, category);
    return NextResponse.json(posts);
  } catch (error) {
    console.error("API Error: Failed to fetch posts:", error);
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 }
    );
  }
}
