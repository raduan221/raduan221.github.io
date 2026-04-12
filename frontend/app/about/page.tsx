import { getExperience, getSkills } from '@/lib/strapi';

export const metadata = {
  title: 'About',
};

export default async function AboutPage() {
  const [skills, experience] = await Promise.all([getSkills(), getExperience()]);

  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-14">
      <h1 className="section-title">About Me</h1>
      <p className="mt-6 max-w-3xl text-zinc-300">
        I&apos;m RASTTHACK, a cybersecurity engineer focused on penetration testing, secure architecture, and practical
        threat modeling. I combine red-team mindset with modern full-stack development to ship resilient systems.
      </p>

      <h2 className="mt-10 text-xl font-semibold text-emerald-300">Core Skills</h2>
      <ul className="mt-4 grid gap-3 md:grid-cols-2">
        {skills.map((skill) => (
          <li key={skill.documentId} className="rounded-lg border border-emerald-400/20 bg-[#0f1714]/70 p-4">
            <span>{skill.name}</span>
            <span className="ml-2 text-xs text-zinc-400">({skill.level})</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-xl font-semibold text-emerald-300">Experience</h2>
      <div className="mt-4 space-y-3">
        {experience.map((job) => (
          <article key={job.documentId} className="rounded-lg border border-emerald-400/20 bg-[#0f1714]/70 p-4">
            <h3 className="font-medium">{job.role}</h3>
            <p className="text-sm text-zinc-400">{job.company}</p>
            <p className="mt-1 text-xs text-zinc-500">
              {new Date(job.startDate).toLocaleDateString()} - {job.endDate ? new Date(job.endDate).toLocaleDateString() : 'Present'}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
