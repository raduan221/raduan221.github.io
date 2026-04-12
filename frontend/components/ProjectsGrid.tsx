import type { Project } from '@/lib/types';

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <h2 className="section-title">Projects</h2>
      <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <article key={project.documentId} className="group rounded-xl border border-emerald-400/20 bg-[#0f1b16]/70 p-5 transition hover:-translate-y-1 hover:border-emerald-300/60">
            <h3 className="text-lg font-semibold text-emerald-300">{project.title}</h3>
            <p className="mt-2 text-sm text-zinc-300">{project.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.techStack?.map((tech) => (
                <li key={tech} className="rounded-full border border-emerald-300/30 px-2 py-1 text-xs">
                  {tech}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex gap-4 text-sm">
              <a className="text-emerald-400 hover:text-emerald-300" href={project.githubLink} target="_blank" rel="noreferrer">
                GitHub
              </a>
              {project.liveLink ? (
                <a className="text-emerald-400 hover:text-emerald-300" href={project.liveLink} target="_blank" rel="noreferrer">
                  Live Demo
                </a>
              ) : null}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
