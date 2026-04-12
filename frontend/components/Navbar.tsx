import Link from 'next/link';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Writeups' },
  { href: '/contact', label: 'Contact' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-emerald-400/20 bg-[#0d1117]/70 backdrop-blur-xl">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-widest text-emerald-400 neon-text">
          RASTTHACK
        </Link>
        <ul className="flex items-center gap-4 text-sm md:gap-6">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition hover:text-emerald-300">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
