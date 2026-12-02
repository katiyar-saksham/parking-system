import { Link } from 'react-router-dom'

const CITY_QUICK_LINKS = [
  {
    city: 'Greater Noida',
    area: 'Alpha 1 & Pari Chowk',
    lat: 28.4744,
    lng: 77.504,
    note: 'Residential driveways & metro-adjacent bays',
  },
  {
    city: 'Noida',
    area: 'Sector 62 IT Corridor',
    lat: 28.627,
    lng: 77.365,
    note: 'Weekday office-hour car slots',
  },
  {
    city: 'New Delhi',
    area: 'Connaught Place',
    lat: 28.6315,
    lng: 77.2167,
    note: 'Private courtyard spots steps from CP',
  },
  {
    city: 'Gurugram',
    area: 'DLF Cyber Hub',
    lat: 28.495,
    lng: 77.089,
    note: 'Wide SUV & sedan bays near Phase 2',
  },
]

export default function Home() {
  return (
    <div>
      {/* Chapter 1: Obsidian Hero */}
      <section className="bg-[#0C0C0E] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
            <div className="up-reveal lg:col-span-7">
              <h1 className="font-display text-5xl leading-[0.98] text-white sm:text-7xl">
                Idle driveways,
                <span className="block text-[#A1A1AA]">instant city parking.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                Rent a verified parking spot near your destination for the exact hours you need, or
                earn from your own bay while it sits empty.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/search"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E04826] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C63A1B]"
                >
                  <span>Find parking</span>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path
                      d="M3.5 8H12.5M9 4.5L12.5 8L9 11.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </Link>
                <Link
                  to="/register"
                  className="inline-flex items-center rounded-full border border-[#3F3F46] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white"
                >
                  List your spot
                </Link>
              </div>
            </div>

            {/* Architectural Parking-Bay Grid Illustration */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#27272A] bg-[#141417] p-6">
                <svg
                  viewBox="0 0 360 220"
                  className="w-full"
                  fill="none"
                  aria-label="Architectural parking bay layout diagram"
                >
                  <rect x="8" y="8" width="344" height="204" rx="12" stroke="#27272A" strokeWidth="1.5" />
                  {/* Driving lane */}
                  <line x1="24" y1="110" x2="336" y2="110" stroke="#27272A" strokeDasharray="6 6" strokeWidth="1.5" />
                  {/* Top bays */}
                  <rect x="28" y="24" width="88" height="66" rx="6" stroke="#3F3F46" strokeWidth="1.5" />
                  <rect x="136" y="24" width="88" height="66" rx="6" stroke="#E04826" strokeWidth="1.75" fill="#E04826" fillOpacity="0.12" />
                  <rect x="244" y="24" width="88" height="66" rx="6" stroke="#3F3F46" strokeWidth="1.5" />
                  {/* Bottom bays */}
                  <rect x="28" y="130" width="88" height="66" rx="6" stroke="#3F3F46" strokeWidth="1.5" />
                  <rect x="136" y="130" width="88" height="66" rx="6" stroke="#3F3F46" strokeWidth="1.5" />
                  <rect x="244" y="130" width="88" height="66" rx="6" stroke="#3F3F46" strokeWidth="1.5" />
                  {/* Labels */}
                  <text x="72" y="61" textAnchor="middle" fill="#71717A" fontSize="11" fontFamily="Inter, sans-serif">
                    BAY A1
                  </text>
                  <text x="180" y="55" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif">
                    OPEN
                  </text>
                  <text x="180" y="72" textAnchor="middle" fill="#E04826" fontSize="12" fontWeight="700" fontFamily="Inter, sans-serif">
                    ₹50 / hr
                  </text>
                  <text x="288" y="61" textAnchor="middle" fill="#71717A" fontSize="11" fontFamily="Inter, sans-serif">
                    BAY A3
                  </text>
                  <text x="72" y="167" textAnchor="middle" fill="#71717A" fontSize="11" fontFamily="Inter, sans-serif">
                    RESERVED
                  </text>
                  <text x="180" y="167" textAnchor="middle" fill="#71717A" fontSize="11" fontFamily="Inter, sans-serif">
                    BAY B2
                  </text>
                  <text x="288" y="167" textAnchor="middle" fill="#71717A" fontSize="11" fontFamily="Inter, sans-serif">
                    BAY B3
                  </text>
                </svg>

                <div className="mt-4 flex items-center justify-between border-t border-[#27272A] pt-4 text-xs text-[#A1A1AA]">
                  <span>Greater Noida &middot; Alpha 1</span>
                  <span className="tabular-nums font-semibold text-white">10:00 – 20:00 IST</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2: Editorial Manifesto + Asymmetric Driver / Owner Split */}
      <section className="border-b border-[#E4E4E7] bg-[#FAFAF8]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="font-display max-w-4xl text-3xl leading-[1.12] text-[#0C0C0E] sm:text-5xl">
            Every neighborhood already has space. We match drivers who need two predictable hours
            with homeowners whose gates sit open all day.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[#E4E4E7] pt-12 lg:grid-cols-12">
            <div className="lg:col-span-6 lg:border-r lg:border-[#E4E4E7] lg:pr-10">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-3xl text-[#0C0C0E]">For drivers</h2>
                <Link
                  to="/search"
                  className="text-xs font-semibold text-[#E04826] transition-colors hover:text-[#C63A1B]"
                >
                  Open map search &rarr;
                </Link>
              </div>
              <ul className="mt-6 divide-y divide-[#E4E4E7] text-sm text-[#52525B]">
                <li className="flex items-start justify-between gap-4 py-3.5">
                  <span className="font-medium text-[#0C0C0E]">Radius &amp; vehicle match</span>
                  <span className="text-right">Filter Bike, Car, or SUV bays up to 50 km away</span>
                </li>
                <li className="flex items-start justify-between gap-4 py-3.5">
                  <span className="font-medium text-[#0C0C0E]">Window-level availability</span>
                  <span className="text-right">Only slots free for your exact start and end time</span>
                </li>
                <li className="flex items-start justify-between gap-4 py-3.5">
                  <span className="font-medium text-[#0C0C0E]">Zero double-booking</span>
                  <span className="text-right">Row-locked reservation guarantees your bay</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 lg:pl-2">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-3xl text-[#0C0C0E]">For space owners</h2>
                <Link
                  to="/register"
                  className="text-xs font-semibold text-[#E04826] transition-colors hover:text-[#C63A1B]"
                >
                  Create owner account &rarr;
                </Link>
              </div>
              <ul className="mt-6 divide-y divide-[#E4E4E7] text-sm text-[#52525B]">
                <li className="flex items-start justify-between gap-4 py-3.5">
                  <span className="font-medium text-[#0C0C0E]">Weekly hour rules</span>
                  <span className="text-right">Open your slot Monday–Friday or weekends only</span>
                </li>
                <li className="flex items-start justify-between gap-4 py-3.5">
                  <span className="font-medium text-[#0C0C0E]">Approve every stay</span>
                  <span className="text-right">Confirm, complete, or decline requests in one click</span>
                </li>
                <li className="flex items-start justify-between gap-4 py-3.5">
                  <span className="font-medium text-[#0C0C0E]">Clear payout ledger</span>
                  <span className="text-right">Track gross, platform fee, and net earnings live</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3: Active NCR Zones (Direct Jump into Search) */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-display text-4xl text-[#0C0C0E] sm:text-5xl">
              Explore active neighborhoods
            </h2>
            <Link
              to="/search"
              className="text-sm font-semibold text-[#0C0C0E] underline decoration-[#E04826] underline-offset-4 hover:text-[#E04826]"
            >
              View all on map
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 divide-y divide-[#E4E4E7] border-y border-[#E4E4E7] sm:grid-cols-2 sm:divide-y-0">
            {CITY_QUICK_LINKS.map((item, idx) => (
              <Link
                key={item.city}
                to={`/search?lat=${item.lat}&lng=${item.lng}&radiusKm=5`}
                className={`group flex items-center justify-between gap-4 py-6 transition-colors hover:bg-[#FAFAF8] ${
                  idx % 2 === 0 ? 'sm:pr-8 sm:border-r sm:border-[#E4E4E7]' : 'sm:pl-8'
                } ${idx < 2 ? 'sm:border-b sm:border-[#E4E4E7]' : ''}`}
              >
                <div>
                  <h3 className="font-display text-2xl text-[#0C0C0E] group-hover:text-[#E04826]">
                    {item.city}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#52525B]">{item.area}</p>
                  <p className="mt-1 text-xs text-[#71717A]">{item.note}</p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E4E4E7] text-[#0C0C0E] transition-colors group-hover:border-[#E04826] group-hover:bg-[#E04826] group-hover:text-white">
                  &rarr;
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
