export default function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center py-8" role="status" aria-label={label}>
      <div className="h-7 w-7 animate-spin rounded-full border-3 border-slate-200 border-t-indigo-600" />
    </div>
  )
}
