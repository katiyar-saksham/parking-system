import { Link } from 'react-router-dom'

export default function Home() {
  const features = [
    {
      title: 'Search by location',
      description: 'Find available parking slots near your destination filtered by date, time window, and vehicle type.',
    },
    {
      title: 'Book instantly',
      description: 'Reserve a guaranteed time slot with transparent hourly pricing and clear booking status tracking.',
    },
    {
      title: 'Earn from idle space',
      description: 'List your residential or commercial parking bay for specific hours and track your earnings.',
    },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <section className="rounded-xl border border-slate-200 bg-white px-6 py-12 text-center shadow-xs sm:px-12">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">Urban Park</h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
          Rent a parking spot near you, or earn from yours when it sits empty
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/search"
            className="rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Find parking
          </Link>
          <Link
            to="/register"
            className="rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            List your spot
          </Link>
        </div>
      </section>

      <section className="mt-10 grid gap-6 sm:grid-cols-3">
        {features.map((feature) => (
          <div key={feature.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-lg font-semibold text-slate-900">{feature.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
