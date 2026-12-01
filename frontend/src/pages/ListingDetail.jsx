import { useParams } from 'react-router-dom'

export default function ListingDetail() {
  const { id } = useParams()

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-xs">
        <h1 className="text-2xl font-bold text-slate-900">Listing #{id}</h1>
        <p className="mt-2 text-sm text-slate-600">Coming in the next step</p>
      </div>
    </div>
  )
}
