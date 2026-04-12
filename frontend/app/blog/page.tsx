import { BlogList } from '@/components/BlogList';
import { getBlogPosts } from '@/lib/strapi';

export const metadata = {
  title: 'Writeups',
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <section className="py-10">
      <BlogList posts={posts} />
    </section>
  );
}
