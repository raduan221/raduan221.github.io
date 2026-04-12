'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const lines = ['> Initializing RASTTHACK...', '> Access Granted'];

export function Hero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [typed, setTyped] = useState('');

  useEffect(() => {
    const target = lines[lineIndex];
    if (!target) return;

    let current = 0;
    const typeInterval = setInterval(() => {
      current += 1;
      setTyped(target.slice(0, current));

      if (current === target.length) {
        clearInterval(typeInterval);
        if (lineIndex < lines.length - 1) {
          setTimeout(() => {
            setLineIndex((prev) => prev + 1);
            setTyped('');
          }, 400);
        }
      }
    }, 45);

    return () => clearInterval(typeInterval);
  }, [lineIndex]);

  return (
    <section className="mx-auto w-full max-w-6xl px-6 pt-20 pb-10">
      <div className="terminal-card p-6 md:p-10">
        <p className="mb-2 text-xs text-emerald-300/70">root@rastthack:~$</p>
        {lines.map((line, idx) => (
          <p key={line} className="font-medium text-emerald-300">
            {idx < lineIndex ? line : idx === lineIndex ? typed : ''}
            {idx === lineIndex ? <span className="cursor">_</span> : null}
          </p>
        ))}
      </div>

      <div className="mt-8 space-y-5">
        <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
          Offensive Security Engineer & <span className="text-emerald-400 neon-text">Full-Stack Builder</span>
        </h1>
        <p className="max-w-2xl text-zinc-300">
          I build secure web apps, share practical CTF writeups, and design tools that help teams identify and fix
          vulnerabilities faster.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/projects" className="btn-primary">
            Explore Projects
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
