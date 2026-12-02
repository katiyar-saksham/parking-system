import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import apiClient from '../api/client'
import ErrorMessage from '../components/ErrorMessage'
import Spinner from '../components/Spinner'
import ResultCard from '../components/search/ResultCard'
import ResultsMap from '../components/search/ResultsMap'
import SearchFilters from '../components/search/SearchFilters'
import { getErrorMessage } from '../utils/errors'
import { tomorrowString } from '../utils/format'

function parseParams(searchParams) {
  const latRaw = Number(searchParams.get('lat'))
  const lngRaw = Number(searchParams.get('lng'))
  const radiusRaw = Number(searchParams.get('radiusKm'))

  return {
    lat: searchParams.has('lat') && !Number.isNaN(latRaw) ? latRaw : 28.4744,
    lng: searchParams.has('lng') && !Number.isNaN(lngRaw) ? lngRaw : 77.504,
    date: searchParams.get('date') || tomorrowString(),
    startTime: searchParams.get('startTime') || '10:00',
    endTime: searchParams.get('endTime') || '12:00',
    radiusKm: searchParams.has('radiusKm') && !Number.isNaN(radiusRaw) ? radiusRaw : 3,
    vehicleType: searchParams.get('vehicleType') || 'Any',
  }
}

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams()
  const params = useMemo(() => parseParams(searchParams), [searchParams])

  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [mobileTab, setMobileTab] = useState('list')

  const requestSeqRef = useRef(0)
  const cardRefs = useRef({})

  useEffect(() => {
    const seq = ++requestSeqRef.current
    setLoading(true)
    setError('')
    setSelectedId(null)

    const query = {
      lat: params.lat,
      lng: params.lng,
      date: params.date,
      startTime: params.startTime,
      endTime: params.endTime,
      radiusKm: params.radiusKm,
    }
    if (params.vehicleType && params.vehicleType !== 'Any') {
      query.vehicleType = params.vehicleType
    }

    apiClient
      .get('/api/search', { params: query })
      .then((res) => {
        if (seq !== requestSeqRef.current) return
        setResults(res.data || [])
      })
      .catch((err) => {
        if (seq !== requestSeqRef.current) return
        setResults([])
        setError(getErrorMessage(err))
      })
      .finally(() => {
        if (seq !== requestSeqRef.current) return
        setLoading(false)
      })
  }, [params])

  const applyParams = (next) => {
    const nextSearch = new URLSearchParams()
    nextSearch.set('lat', String(next.lat))
    nextSearch.set('lng', String(next.lng))
    nextSearch.set('date', next.date)
    nextSearch.set('startTime', next.startTime)
    nextSearch.set('endTime', next.endTime)
    nextSearch.set('radiusKm', String(next.radiusKm))
    if (next.vehicleType && next.vehicleType !== 'Any') {
      nextSearch.set('vehicleType', next.vehicleType)
    }
    setSearchParams(nextSearch)
  }

  const handlePickLocation = (lat, lng) => {
    applyParams({ ...params, lat, lng })
  }

  const handleMarkerSelect = (id) => {
    setSelectedId(id)
    const node = cardRefs.current[id]
    if (node) {
      node.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  const searchWindow = {
    date: params.date,
    startTime: params.startTime,
    endTime: params.endTime,
  }

  const countLabel = results.length === 1 ? '1 spot found' : `${results.length} spots found`

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="font-display text-4xl text-[#0C0C0E] sm:text-5xl">Find a parking bay</h1>
        <p className="text-xs text-[#71717A]">Click anywhere on the map to move your search pin</p>
      </div>

      <SearchFilters params={params} onApply={applyParams} />

      <div className="mt-4 flex gap-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobileTab('list')}
          className={`flex-1 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            mobileTab === 'list'
              ? 'bg-[#0C0C0E] text-white'
              : 'border border-[#D4D4D8] bg-white text-[#0C0C0E]'
          }`}
        >
          List
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('map')}
          className={`flex-1 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
            mobileTab === 'map'
              ? 'bg-[#0C0C0E] text-white'
              : 'border border-[#D4D4D8] bg-white text-[#0C0C0E]'
          }`}
        >
          Map
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div
          className={`lg:col-span-5 lg:h-[calc(100vh-8rem)] lg:overflow-y-auto lg:pr-1 ${
            mobileTab === 'list' ? 'block' : 'hidden lg:block'
          }`}
        >
          {loading && <Spinner label="Searching parking spots..." />}

          {!loading && error && <ErrorMessage message={error} />}

          {!loading && !error && results.length === 0 && (
            <div className="rounded-2xl border border-[#E4E4E7] bg-white p-8 text-center text-sm text-[#52525B]">
              No parking is available for that time. Try a larger radius or a different time.
            </div>
          )}

          {!loading && !error && results.length > 0 && (
            <div className="space-y-4">
              <h2 className="tabular-nums text-xs font-semibold tracking-wide text-[#52525B]">
                {countLabel}
              </h2>
              {results.map((listing) => (
                <ResultCard
                  key={listing.id}
                  listing={listing}
                  selected={listing.id === selectedId}
                  onSelect={setSelectedId}
                  searchWindow={searchWindow}
                  cardRef={(el) => {
                    if (el) {
                      cardRefs.current[listing.id] = el
                    } else {
                      delete cardRefs.current[listing.id]
                    }
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div
          className={`lg:col-span-7 lg:sticky lg:top-20 lg:self-start ${
            mobileTab === 'map' ? 'block' : 'hidden lg:block'
          }`}
        >
          <ResultsMap
            origin={{ lat: params.lat, lng: params.lng }}
            radiusKm={params.radiusKm}
            results={results}
            selectedId={selectedId}
            onSelect={handleMarkerSelect}
            onPickLocation={handlePickLocation}
            searchWindow={searchWindow}
          />
        </div>
      </div>
    </div>
  )
}
