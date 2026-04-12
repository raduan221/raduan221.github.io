export function Footer() {
  return (
    <footer className="mt-auto border-t border-emerald-400/20 py-8 text-center text-sm text-zinc-400">
      <p>© {new Date().getFullYear()} RASTTHACK · Built with Next.js + Strapi</p>
    </footer>
  );
}
