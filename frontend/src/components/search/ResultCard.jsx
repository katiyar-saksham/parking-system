import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatDistance, formatPrice, vehicleLabel } from '../../utils/format'

export default function ResultCard({ listing, selected, onSelect, searchWindow, cardRef }) {
  const [imgFailed, setImgFailed] = useState(false)

  const durationText =
    listing.durationHours === 1
      ? '1 hr'
      : `${Number(listing.durationHours)} hrs`

  const bookingUrl = `/listings/${listing.id}?date=${encodeURIComponent(searchWindow.date)}&startTime=${encodeURIComponent(searchWindow.startTime)}&endTime=${encodeURIComponent(searchWindow.endTime)}`

  return (
    <article
      ref={cardRef}
      onClick={() => onSelect(listing.id)}
      className={`cursor-pointer overflow-hidden rounded-xl border bg-white shadow-xs transition ${
        selected
          ? 'border-indigo-600 ring-2 ring-indigo-600'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div className="aspect-video w-full bg-slate-200">
        {listing.photoUrl && !imgFailed ? (
          <img
            src={listing.photoUrl}
            alt={listing.title}
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-slate-200 text-3xl font-bold text-slate-500">
            P
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold text-slate-900">{listing.title}</h3>
          <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
            {vehicleLabel(listing.vehicleType)}
          </span>
        </div>

        <p className="mt-1 text-sm text-slate-600">
          {listing.address}, {listing.city}
        </p>

        <div className="mt-3 flex items-center justify-between text-sm">
          <span className="font-semibold text-slate-900">
            {formatPrice(listing.pricePerHour)}/hr
          </span>
          <span className="text-slate-600">{formatDistance(listing.distanceKm)}</span>
        </div>

        <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3">
          <div>
            <p className="text-xs text-slate-500">Estimated total ({durationText})</p>
            <p className="text-base font-bold text-indigo-600">
              {formatPrice(listing.estimatedTotal)}
            </p>
          </div>

          <Link
            to={bookingUrl}
            onClick={(e) => e.stopPropagation()}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Book
          </Link>
        </div>
      </div>
    </article>
  )
}
