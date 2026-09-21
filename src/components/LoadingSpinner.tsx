export const LoadingSpinner = () => (
  <div className="min-h-dvh bg-paper text-ink max-w-md mx-auto flex items-center justify-center" role="status" aria-label="Memuat">
    <div className="flex flex-col items-center gap-3">
      <span className="block w-12 h-12 rounded-full border-4 border-ink/15 border-t-ink animate-spin" />
      <span className="text-sm font-bold text-ink/60">Memuat...</span>
    </div>
  </div>
)
