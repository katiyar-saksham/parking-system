import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    navigate('/login')
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" onClick={closeMenu} className="text-xl font-bold text-indigo-600">
          Urban Park
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <div className="hidden items-center gap-5 md:flex">
          {!user && (
            <>
              <Link to="/search" className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                Search
              </Link>
              <Link to="/login" className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                Login
              </Link>
              <Link
                to="/register"
                className="rounded-lg bg-indigo-600 px-3.5 py-2 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Register
              </Link>
            </>
          )}

          {user?.role === 'DRIVER' && (
            <>
              <Link to="/search" className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                Search
              </Link>
              <Link to="/my-bookings" className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                My Bookings
              </Link>
              <span className="text-sm text-slate-500">{user.name}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Logout
              </button>
            </>
          )}

          {user?.role === 'OWNER' && (
            <>
              <Link to="/owner/listings" className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                My Listings
              </Link>
              <Link to="/owner/bookings" className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                Bookings
              </Link>
              <Link to="/owner/earnings" className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                Earnings
              </Link>
              <span className="text-sm text-slate-500">{user.name}</span>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            {!user && (
              <>
                <Link to="/search" onClick={closeMenu} className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                  Search
                </Link>
                <Link to="/login" onClick={closeMenu} className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                  Login
                </Link>
                <Link to="/register" onClick={closeMenu} className="text-sm font-medium text-indigo-600">
                  Register
                </Link>
              </>
            )}

            {user?.role === 'DRIVER' && (
              <>
                <span className="text-sm font-medium text-slate-500">{user.name}</span>
                <Link to="/search" onClick={closeMenu} className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                  Search
                </Link>
                <Link to="/my-bookings" onClick={closeMenu} className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                  My Bookings
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-fit rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Logout
                </button>
              </>
            )}

            {user?.role === 'OWNER' && (
              <>
                <span className="text-sm font-medium text-slate-500">{user.name}</span>
                <Link to="/owner/listings" onClick={closeMenu} className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                  My Listings
                </Link>
                <Link to="/owner/bookings" onClick={closeMenu} className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                  Bookings
                </Link>
                <Link to="/owner/earnings" onClick={closeMenu} className="text-sm font-medium text-slate-700 hover:text-indigo-600">
                  Earnings
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-fit rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}
