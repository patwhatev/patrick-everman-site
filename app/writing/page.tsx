import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Writing by Patrick Everman on quality engineering, test automation, incident management, and engineering leadership.",
};

type Post = {
  slug: string;
  title: string;
  date: string; // ISO date, e.g. "2026-12-06"
  summary: string;
};

// Add posts here as they're written.
const posts: Post[] = [];

export default function WritingPage() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <header className="mb-12">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Writing</h1>
        <p className="text-gray-600 leading-relaxed">
          Notes on quality engineering, test automation, incident management,
          and building teams.
        </p>
      </header>

      {posts.length === 0 ? (
        <p className="text-gray-400">Nothing here yet — check back soon.</p>
      ) : (
        <ul className="space-y-10">
          {posts.map((post) => (
            <li key={post.slug}>
              <time dateTime={post.date} className="text-sm text-gray-400">
                {post.date}
              </time>
              <h2 className="font-semibold text-gray-900 mt-1">{post.title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed mt-1">
                {post.summary}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
