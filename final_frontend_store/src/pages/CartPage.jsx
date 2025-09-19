import React, {useState, useEffect} from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function CartPage(){
  const [items, setItems] = useState([])
  const navigate = useNavigate()
  useEffect(()=>{ load() },[])
  function load(){
    const cart = JSON.parse(localStorage.getItem('cart_v1')||'{}')
    import('../data/products.json').then(mod=>{
      const all = mod.default
      const arr = Object.entries(cart).map(([id,qty])=>{
        const p = all.find(x=>x.id===id)
        return {...p, qty}
      })
      setItems(arr)
    })
  }
  function remove(id){
    const cart = JSON.parse(localStorage.getItem('cart_v1')||'{}')
    delete cart[id]
    localStorage.setItem('cart_v1', JSON.stringify(cart))
    load()
  }
  function changeQty(id, q){
    const cart = JSON.parse(localStorage.getItem('cart_v1')||'{}')
    cart[id] = q
    if(q<=0) delete cart[id]
    localStorage.setItem('cart_v1', JSON.stringify(cart))
    load()
  }
  const subtotal = items.reduce((s,i)=>s + i.price * i.qty, 0).toFixed(2)
  return (<div className="container">
    <h2 className="section-title">Your Cart</h2>
    {items.length===0 ? <div className="muted">Your cart is empty. <Link to="/">Continue shopping</Link></div> : (
      <div className="cart-list">
        {items.map(it=>(
          <div key={it.id} className="cart-item">
            <img src={it.image} className="cart-img"/>
            <div className="cart-info">
              <strong>{it.title}</strong>
              <div className="muted">${it.price.toFixed(2)}</div>
              <div className="qty-row">
                Qty: <input type="number" value={it.qty} min="1" onChange={(e)=>changeQty(it.id, parseInt(e.target.value||1))} />
                <button className="link" onClick={()=>remove(it.id)}>Remove</button>
              </div>
            </div>
          </div>
        ))}
        <div className="cart-summary">
          <div><strong>Subtotal:</strong> ${subtotal}</div>
          <div className="cart-actions">
            <button className="btn" onClick={()=>navigate('/checkout')}>Checkout</button>
            <Link to="/" className="btn ghost">Continue Shopping</Link>
          </div>
        </div>
      </div>
    )}
  </div>)
}
