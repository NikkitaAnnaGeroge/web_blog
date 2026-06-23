import { NextRequest, NextResponse } from "next/server";
import { getPostById, addComment, toggleLike } from "@/lib/mockData";

type Params = Promise<{ id: string }>;

export async function GET(
  request: NextRequest,
  { params }: { params: Params }
) {
  try {
    const { id } = await params;
    const post = getPostById(id);

    if (!post) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 200));

    return NextResponse.json(post);
  } catch (error) {
    console.error(`API Error: Failed to fetch post details for ID:`, error);
    return NextResponse.json(
      { error: "Failed to fetch post details" },
      { status: 500 }
    );
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Params }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { name, content } = body;

    if (!name || !content) {
      return NextResponse.json(
        { error: "Name and content are required fields" },
        { status: 400 }
      );
    }

    const comment = addComment(id, { name, content });
    if (!comment) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    return NextResponse.json(comment, { status: 201 });
  } catch (error) {
    console.error("API Error: Failed to add comment:", error);
    return NextResponse.json(
      { error: "Failed to add comment" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Params }
) {
  try {
    const { id } = await params;
    const result = toggleLike(id);

    if (!result) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error("API Error: Failed to toggle like:", error);
    return NextResponse.json(
      { error: "Failed to process request" },
      { status: 500 }
    );
  }
}
