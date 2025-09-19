import React, {useState, useEffect} from 'react'
import { useNavigate } from 'react-router-dom'
export default function Checkout(){ 
  const [items, setItems] = useState([])
  const [form, setForm] = useState({name:'', email:'', phone:'', address:''})
  const navigate = useNavigate()
  useEffect(()=>{ 
    const cart = JSON.parse(localStorage.getItem('cart_v1')||'{}')
    import('../data/products.json').then(mod=>{
      const all = mod.default
      const arr = Object.entries(cart).map(([id,qty])=>{
        const p = all.find(x=>x.id===id)
        return {...p, qty}
      })
      setItems(arr)
    })
  },[])
  const subtotal = items.reduce((s,i)=>s + i.price * i.qty, 0).toFixed(2)
  function placeOrder(e){
    e.preventDefault()
    // Dummy success: clear cart and navigate to success
    localStorage.removeItem('cart_v1')
    navigate('/success')
  }
  return (<div className="container">
    <h2 className="section-title">Checkout</h2>
    {items.length===0 ? <div className="muted">No items in cart. <a href="/">Go back</a></div> : (
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={placeOrder}>
          <label>Name<input required value={form.name} onChange={(e)=>setForm({...form, name:e.target.value})} /></label>
          <label>Email<input required value={form.email} onChange={(e)=>setForm({...form, email:e.target.value})} /></label>
          <label>Phone<input required value={form.phone} onChange={(e)=>setForm({...form, phone:e.target.value})} /></label>
          <label>Address<textarea required value={form.address} onChange={(e)=>setForm({...form, address:e.target.value})} /></label>
          <div className="muted">Payment: <strong>Cash on Delivery</strong></div>
          <button className="btn" type="submit">Place Order (COD)</button>
        </form>
        <div className="order-summary">
          <h3>Order Summary</h3>
          {items.map(it=>(<div key={it.id} className="summary-item"><img src={it.image} /><div>{it.title} x {it.qty} <div className="muted">${(it.price*it.qty).toFixed(2)}</div></div></div>))}
          <div className="muted" style={{marginTop:12}}><strong>Total:</strong> ${subtotal}</div>
        </div>
      </div>
    )}
  </div>)
}
