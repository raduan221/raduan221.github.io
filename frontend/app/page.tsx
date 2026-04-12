import { BlogList } from '@/components/BlogList';
import { Hero } from '@/components/Hero';
import { ProjectsGrid } from '@/components/ProjectsGrid';
import { SkillsSection } from '@/components/SkillsSection';
import { getBlogPosts, getProjects, getSkills } from '@/lib/strapi';

export default async function HomePage() {
  const [projects, posts, skills] = await Promise.all([getProjects(), getBlogPosts(), getSkills()]);

  return (
    <>
      <Hero />
      <SkillsSection skills={skills.slice(0, 4)} />
      <ProjectsGrid projects={projects.slice(0, 6)} />
      <BlogList posts={posts.slice(0, 3)} />
    </>
  );
}
