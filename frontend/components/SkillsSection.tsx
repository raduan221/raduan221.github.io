import type { Skill } from '@/lib/types';

export function SkillsSection({ skills }: { skills: Skill[] }) {
  return (
    <section className="mx-auto w-full max-w-6xl px-6 py-10">
      <h2 className="section-title">Skills</h2>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {skills.map((skill) => (
          <article key={skill.documentId} className="rounded-xl border border-emerald-300/20 bg-[#0b1410]/70 p-4">
            <div className="mb-2 flex items-center justify-between">
              <h3>{skill.name}</h3>
              <span className="text-xs text-emerald-300/80">{skill.level}</span>
            </div>
            <div className="h-2 rounded-full bg-[#1a2a21]">
              <div className="h-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(0,255,159,.6)]" style={{ width: `${skill.percentage}%` }} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
