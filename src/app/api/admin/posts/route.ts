import { NextResponse } from "next/server";
import { deleteBlogPost, listBlogPosts, upsertBlogPost } from "@/lib/db";
import { assertAdmin, badRequest } from "@/lib/api-helpers";
import { blogPostSchema } from "@/lib/validation";

export async function GET() {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;
  return NextResponse.json({ posts: listBlogPosts(false) });
}

export async function POST(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const body = await req.json();
  const parsed = blogPostSchema.safeParse(body);
  if (!parsed.success) {
    return badRequest(
      parsed.error.issues[0]?.message || "Invalid blog post data",
      parsed.error.flatten()
    );
  }

  const saved = upsertBlogPost({
    ...parsed.data,
    id: parsed.data.id || "",
    publishedAt: parsed.data.publishedAt || new Date().toISOString(),
  });
  return NextResponse.json({ post: saved });
}

export async function DELETE(req: Request) {
  const auth = await assertAdmin();
  if (!auth.ok) return auth.response;

  const id = new URL(req.url).searchParams.get("id") || "";
  if (!id) return badRequest("Blog post id required");
  deleteBlogPost(id);
  return NextResponse.json({ ok: true });
}
