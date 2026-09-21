export const LoadingSpinner = () => (
  <div className="flex flex-1 items-center justify-center min-h-[60dvh]" role="status" aria-label="Memuat">
    <div className="flex flex-col items-center gap-3">
      <span className="block w-12 h-12 rounded-full border-4 border-ink/15 border-t-ink animate-spin" />
      <span className="text-sm font-bold text-ink/60">Memuat...</span>
    </div>
  </div>
)
