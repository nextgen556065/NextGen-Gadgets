import React, {useState, useEffect} from 'react'
import Toast from '../components/Toast'
import products from '../data/products.json'
import { useNavigate } from 'react-router-dom'

export default function Home(){
  const [toast, setToast] = useState('')
  const navigate = useNavigate()
  useEffect(()=>{ const saved = localStorage.getItem('cart_v1'); if(!saved) localStorage.setItem('cart_v1', '{}') },[])
  function addToCart(p){
    const cart = JSON.parse(localStorage.getItem('cart_v1')||'{}')
    cart[p.id] = (cart[p.id]||0) + 1
    localStorage.setItem('cart_v1', JSON.stringify(cart))
    setToast('Item added to cart!')
  }
  return (<div className="container">
    <div className="banner">
      <img src="/banner.jpg" alt="banner" className="banner-img"/>
      <div className="banner-text">
        <h1>Power your phone. Style your life.</h1>
        <p>Top mobile accessories — chargers, earbuds, cases & more.</p>
        <button className="btn large" onClick={()=>window.scrollTo({top:600, behavior:'smooth'})}>Shop Now</button>
      </div>
    </div>

    <h2 className="section-title">Featured Accessories</h2>
    <div className="grid">
      {products.map(p=>(
        <div key={p.id} className="card">
          <img src={p.image} alt={p.title} className="product-img"/>
          <h3>{p.title}</h3>
          <p className="muted">{p.description}</p>
          <div className="card-row">
            <div className="price">${p.price.toFixed(2)}</div>
            <div>
              <button className="btn" onClick={()=>addToCart(p)}>Add to Cart</button>
            </div>
          </div>
        </div>
      ))}
    </div>

    <Toast message={toast} onClose={()=>setToast('')} />
  </div>)
}
