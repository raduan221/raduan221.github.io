export function LoadingScanner() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center px-6">
      <div className="w-full max-w-xl rounded-xl border border-emerald-400/30 bg-[#0a1410] p-5">
        <p className="mb-3 text-xs text-emerald-300/70">system://scanner.boot</p>
        <div className="relative h-4 overflow-hidden rounded bg-[#1a2b23]">
          <div className="scanner absolute inset-y-0 left-0 w-1/3 bg-emerald-400/70" />
        </div>
      </div>
    </div>
  );
}
