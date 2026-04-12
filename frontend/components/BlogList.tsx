import type { BlogPost } from '@/lib/types';

export function BlogList({ posts }: { posts: BlogPost[] }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <h2 className="section-title">Blog / Writeups</h2>
      <div className="mt-6 space-y-4">
        {posts.map((post) => (
          <article key={post.documentId} className="rounded-xl border border-emerald-400/20 bg-[#0f1714]/70 p-5 hover:border-emerald-300/60">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl text-emerald-300">{post.title}</h3>
              <span className="text-xs text-zinc-400">{new Date(post.publishedDate).toLocaleDateString()}</span>
            </div>
            <p className="text-sm text-zinc-300">{post.excerpt}</p>
            <div className="mt-3 flex flex-wrap gap-2 text-xs text-emerald-200/80">
              {post.tags?.map((tag) => (
                <span key={tag} className="rounded-full border border-emerald-300/30 px-2 py-1">
                  #{tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
