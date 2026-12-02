import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-20 text-center">
      <div className="rounded-2xl border border-[#E4E4E7] bg-white p-10">
        <h1 className="font-display text-4xl text-[#0C0C0E]">Page not found</h1>
        <p className="mt-2 text-sm text-[#52525B]">The page you are looking for does not exist.</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-[#0C0C0E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#E04826]"
        >
          Back to Home
        </Link>
      </div>
    </div>
  )
}
