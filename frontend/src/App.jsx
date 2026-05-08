import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import BuySell from './pages/BuySell'
import CarHire from './pages/CarHire'
import Chauffeur from './pages/Chauffeur'
import Import from './pages/Import'
import PrePurchase from './pages/PrePurchase'
import Contact from './pages/Contact'
import VehicleDetail from './pages/VehicleDetail'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main style={{ paddingTop: '70px' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/buy-sell" element={<BuySell />} />
          <Route path="/car-hire" element={<CarHire />} />
          <Route path="/chauffeur" element={<Chauffeur />} />
          <Route path="/import" element={<Import />} />
          <Route path="/pre-purchase" element={<PrePurchase />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/vehicle/:id" element={<VehicleDetail />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
