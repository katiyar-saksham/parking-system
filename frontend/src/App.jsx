import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import Home from './pages/Home'
import ListingDetail from './pages/ListingDetail'
import Login from './pages/Login'
import MyBookings from './pages/MyBookings'
import NotFound from './pages/NotFound'
import Register from './pages/Register'
import Search from './pages/Search'
import Earnings from './pages/owner/Earnings'
import MyListings from './pages/owner/MyListings'
import OwnerBookings from './pages/owner/OwnerBookings'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="flex min-h-screen flex-col bg-[#FAFAF8] text-[#0C0C0E]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/search" element={<Search />} />
              <Route path="/listings/:id" element={<ListingDetail />} />
              <Route
                path="/my-bookings"
                element={
                  <ProtectedRoute role="DRIVER">
                    <MyBookings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/listings"
                element={
                  <ProtectedRoute role="OWNER">
                    <MyListings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/bookings"
                element={
                  <ProtectedRoute role="OWNER">
                    <OwnerBookings />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/owner/earnings"
                element={
                  <ProtectedRoute role="OWNER">
                    <Earnings />
                  </ProtectedRoute>
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </AuthProvider>
    </BrowserRouter>
  )
}
