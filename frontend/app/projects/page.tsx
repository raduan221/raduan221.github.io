import { ProjectsGrid } from '@/components/ProjectsGrid';
import { getProjects } from '@/lib/strapi';

export const metadata = {
  title: 'Projects',
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="py-10">
      <ProjectsGrid projects={projects} />
    </section>
  );
}
