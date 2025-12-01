"use client";

import React, { useState } from 'react'
import Link from 'next/link'
import { useCart } from '../components/context/CartContext'
import CartModal from '../components/cart/CartModal'

export default function Nav() {
  const { cartCount } = useCart()
  const [showCart, setShowCart] = useState(false)

  return (
    <div>
        <nav className="navbar navbar-expand-lg bg-info" style={{minHeight:'7rem'}}>
  <div className="container-fluid">
    <Link className="navbar-brand text-light" href="/">
      <img src="/logoo.png" alt="" style={{maxHeight:'60px'}}/>
    </Link>

    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon bg-light"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav mx-auto">  {/* Center Nav Links */}
        <li className="nav-item">
          <Link className="nav-link active text-light" href="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" href="/products">Products</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" href="/contact">Contact</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-light" href="/about">About</Link>
        </li>
      </ul>

      <button
        className="btn btn-light position-relative"
        onClick={() => setShowCart(true)}
      >
        🛒 Cart
        {cartCount > 0 && (
          <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  </div>
</nav>

      <CartModal show={showCart} onClose={() => setShowCart(false)} />
    </div>
  )
}
