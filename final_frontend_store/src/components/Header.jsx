import React, {useEffect, useState} from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header(){
  const [count, setCount] = useState(0)
  const location = useLocation()
  useEffect(()=>{
    const cart = JSON.parse(localStorage.getItem('cart_v1')||'{}')
    const c = Object.values(cart).reduce((s,n)=>s+n,0)
    setCount(c)
  }, [location])
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <img src="/logo.png" alt="logo" className="logo" />
          <div className="brand-text"><strong>Pixel Power</strong><span>Accessories</span></div>
        </div>
        <nav>
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/cart" className="cart-btn">🛒 Cart <span className="cart-count">{count}</span></Link>
        </nav>
      </div>
    </header>
  )
}
