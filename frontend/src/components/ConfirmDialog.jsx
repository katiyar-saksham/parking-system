import { useEffect } from 'react'

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Confirm',
  danger = false,
  loading = false,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && !loading) {
        onCancel()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, loading, onCancel])

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0C0E]/60 px-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      <div className="up-reveal w-full max-w-md rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-xl sm:p-7">
        <h2 id="confirm-dialog-title" className="font-display text-2xl text-[#0C0C0E]">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#52525B]">{message}</p>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#F4F4F5] pt-4">
          <button
            type="button"
            disabled={loading}
            onClick={onCancel}
            className="rounded-full border border-[#D4D4D8] bg-white px-4 py-2 text-xs font-semibold text-[#0C0C0E] transition-colors hover:border-[#0C0C0E] disabled:opacity-60"
          >
            Go back
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={onConfirm}
            className={`rounded-full px-5 py-2 text-xs font-semibold text-white transition-colors disabled:opacity-60 ${
              danger
                ? 'bg-red-600 hover:bg-red-700'
                : 'bg-[#E04826] hover:bg-[#C63A1B]'
            }`}
          >
            {loading ? 'Please wait...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
