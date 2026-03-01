import React, { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'
import Cart from './pages/Cart.jsx'
import Login from './pages/Login.jsx'
import Products from './pages/Product.jsx'
import { Routes, Route } from 'react-router-dom'
import Footer from './components/Footer.jsx'

const App = () => {

  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart([...cart, product])
  }

  const removeFromCart = (index) => {
    const newCart = cart.filter((item, i) => i !== index)
    setCart(newCart)
  }

  return (
    <>
      <Navbar cartCount={cart.length} />

      <Routes>
        <Route path='/' element={<Home addToCart={addToCart} />} />
        
        <Route 
          path='/cart' 
          element={<Cart cart={cart} removeFromCart={removeFromCart} />} 
        />

        <Route path="/login" element={<Login />} />

        <Route 
          path='/products' 
          element={<Products addToCart={addToCart} />} 
        />

      </Routes>
      <Footer/>
    </>
  )
}

export default App