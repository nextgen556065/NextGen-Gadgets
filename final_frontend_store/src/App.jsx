import React from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Home from './pages/Home'
import CartPage from './pages/CartPage'
import Checkout from './pages/Checkout'
import Success from './pages/Success'
import Header from './components/Header'

export default function App(){
  const navigate = useNavigate()
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<Checkout navigate={navigate} />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </div>
  )
}
