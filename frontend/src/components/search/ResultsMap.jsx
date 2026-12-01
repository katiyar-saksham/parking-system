import { useEffect, useMemo } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Circle, MapContainer, Marker, Popup, TileLayer, useMap, useMapEvents } from 'react-leaflet'
import { Link } from 'react-router-dom'
import { formatPrice } from '../../utils/format'

function zoomForRadius(radiusKm) {
  if (radiusKm <= 1) return 15
  if (radiusKm <= 2) return 14
  if (radiusKm <= 3) return 13
  if (radiusKm <= 5) return 12
  if (radiusKm <= 10) return 11
  if (radiusKm <= 20) return 10
  return 9
}

function MapClickHandler({ onPickLocation }) {
  useMapEvents({
    click(e) {
      onPickLocation(
        Number(e.latlng.lat.toFixed(4)),
        Number(e.latlng.lng.toFixed(4)),
      )
    },
  })
  return null
}

function MapViewportSync({ origin, radiusKm, results, selectedId }) {
  const map = useMap()

  useEffect(() => {
    if (results.length > 0) {
      const points = [
        [origin.lat, origin.lng],
        ...results.map((r) => [r.latitude, r.longitude]),
      ]
      const bounds = L.latLngBounds(points)
      map.fitBounds(bounds, { padding: [40, 40] })
    } else {
      map.setView([origin.lat, origin.lng], zoomForRadius(radiusKm))
    }
  }, [map, origin.lat, origin.lng, radiusKm, results])

  useEffect(() => {
    if (selectedId == null) return
    const target = results.find((r) => r.id === selectedId)
    if (target) {
      map.panTo([target.latitude, target.longitude])
    }
  }, [map, results, selectedId])

  return null
}

export default function ResultsMap({
  origin,
  radiusKm,
  results,
  selectedId,
  onSelect,
  onPickLocation,
  searchWindow,
}) {
  const originIcon = useMemo(
    () =>
      L.divIcon({
        className: 'up-origin-icon',
        html: '<div class="up-origin"></div>',
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      }),
    [],
  )

  return (
    <div className="h-80 w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs lg:h-[calc(100vh-8rem)]">
      <MapContainer
        center={[origin.lat, origin.lng]}
        zoom={zoomForRadius(radiusKm)}
        className="h-full w-full"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapClickHandler onPickLocation={onPickLocation} />
        <MapViewportSync
          origin={origin}
          radiusKm={radiusKm}
          results={results}
          selectedId={selectedId}
        />

        <Marker position={[origin.lat, origin.lng]} icon={originIcon} interactive={false} />

        <Circle
          center={[origin.lat, origin.lng]}
          radius={radiusKm * 1000}
          pathOptions={{
            color: '#4f46e5',
            weight: 1.5,
            fillColor: '#4f46e5',
            fillOpacity: 0.08,
          }}
          interactive={false}
        />

        {results.map((listing) => {
          const isSelected = listing.id === selectedId
          const icon = L.divIcon({
            className: 'up-marker-icon',
            html: `<div class="up-marker${isSelected ? ' up-marker--selected' : ''}">${formatPrice(listing.pricePerHour)}</div>`,
            iconSize: [52, 24],
            iconAnchor: [26, 12],
          })

          const bookingUrl = `/listings/${listing.id}?date=${encodeURIComponent(searchWindow.date)}&startTime=${encodeURIComponent(searchWindow.startTime)}&endTime=${encodeURIComponent(searchWindow.endTime)}`

          return (
            <Marker
              key={listing.id}
              position={[listing.latitude, listing.longitude]}
              icon={icon}
              zIndexOffset={isSelected ? 1000 : 0}
              eventHandlers={{
                click: () => onSelect(listing.id),
              }}
            >
              <Popup>
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-slate-900">{listing.title}</p>
                  <Link
                    to={bookingUrl}
                    className="inline-block font-medium text-indigo-600 hover:text-indigo-700"
                  >
                    Book
                  </Link>
                </div>
              </Popup>
            </Marker>
          )
        })}
      </MapContainer>
    </div>
  )
}
