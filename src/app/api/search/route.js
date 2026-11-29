import { NextResponse } from "next/server";
import BlogPost from "@/lib/models/blogpost.model";
import { connectDB } from "@/lib/mongodb/mongoose";

export const runtime = "nodejs";

const MAX_INPUT_LENGTH = 100;
const MAX_RESULTS = 10;

function escapeSearchText(value) {
  // Treat characters such as "." and "*" as ordinary search text.
  return value.replace(/[.*+?^$|(){}[\]\\]/g, "\\$&");
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("q")?.trim() || "";
  const type = searchParams.get("type")?.trim().toLowerCase() || "all";
  const category = searchParams.get("category")?.trim() || "all";

  if (query.length > MAX_INPUT_LENGTH || category.length > MAX_INPUT_LENGTH) {
    return NextResponse.json(
      { error: "Search text and category can be at most 100 characters." },
      { status: 400 },
    );
  }

  // Blog posts are the only content type currently stored in the database.
  if (type !== "all" && type !== "blog") {
    return NextResponse.json({ results: [] });
  }

  const filter = { published: true };

  if (query) {
    const searchPattern = new RegExp(escapeSearchText(query), "i");
    filter.$or = [{ title: searchPattern }, { summary: searchPattern }];
  }

  if (category.toLowerCase() !== "all") {
    filter.category = new RegExp("^" + escapeSearchText(category) + "$", "i");
  }

  try {
    await connectDB();

    // Return public card fields only. With no filters, this lists recent posts.
    const posts = await BlogPost.find(filter)
      .select("_id title summary category")
      .sort({ createdAt: -1, _id: -1 })
      .limit(MAX_RESULTS)
      .maxTimeMS(3000)
      .lean();

    const results = posts.map((post) => ({
      id: post._id.toString(),
      type: "blog",
      title: post.title,
      summary: post.summary ?? "",
      category: post.category,
      href: "/blog",
    }));

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Search failed:", error.message);
    return NextResponse.json(
      { error: "Search is temporarily unavailable." },
      { status: 503 },
    );
  }
}
