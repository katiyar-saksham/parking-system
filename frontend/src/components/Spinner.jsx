export default function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center py-12" role="status" aria-label={label}>
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#E4E4E7] border-t-[#E04826]" />
    </div>
  )
}
