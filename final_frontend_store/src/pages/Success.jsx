import React from 'react'
import { Link } from 'react-router-dom'
export default function Success(){
  return (<div className="container">
    <div className="success-box">
      <h1>🎉 Thank you! Your order has been placed.</h1>
      <p>We will contact you soon. This is a demo order (no real payment processed).</p>
      <Link to="/" className="btn">Back to Home</Link>
    </div>
  </div>)
}
