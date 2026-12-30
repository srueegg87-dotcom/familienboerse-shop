import React from 'react'
import { useEffect } from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom'
import App from './App.jsx'
import Home from './Home.jsx'
import { PartyPage, PrintPage } from './AreaPages.jsx'
import ItemDetail from './ItemDetail.jsx'
import CheckoutPage from './CheckoutPage.jsx'
import OrderConfirmPage from './OrderConfirmPage.jsx'
import { CartProvider } from './CartContext.jsx'
import CartDrawer from './CartDrawer.jsx'
import '@fontsource-variable/familjen-grotesk'
import './index.css'
import './modern.css'

// Neue Seite beginnt oben, oder beim Abschnitt aus dem Link (#verkaufen).
function ScrollToStart() {
  const { pathname, hash } = useLocation()
  const type = useNavigationType()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else if (type !== 'POP') window.scrollTo(0, 0)
  }, [pathname, hash, type])
  return null
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <CartProvider>
      <ScrollToStart />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/secondhand" element={<App />} />
        <Route path="/partyartikel" element={<PartyPage />} />
        <Route path="/textildruck" element={<PrintPage />} />
        <Route path="/artikel/:id" element={<ItemDetail />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/bestellung/:id" element={<OrderConfirmPage />} />
      </Routes>
      <CartDrawer />
    </CartProvider>
  </BrowserRouter>
)
