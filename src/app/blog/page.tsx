import type { Metadata } from "next";
import { getPostsSorted } from "@/lib/posts";
import { PostCard } from "@/components/post-card";

export const metadata: Metadata = {
  title: "Updates",
  description:
    "News, bhajans, events and darshan from the mission — Satdham, Vandematram Dham, Mission Tiranga and Satyadham Herbal.",
};

export default function BlogPage() {
  const posts = getPostsSorted();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <header className="mb-8 text-center">
        <h1 className="font-display text-maroon text-3xl font-bold">Updates</h1>
        <p className="text-muted-foreground mx-auto mt-2 max-w-2xl">
          Bhajans, satsang, events and darshan from across the mission.
        </p>
      </header>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <PostCard key={p.slug} post={p} />
        ))}
      </div>
    </div>
  );
}
