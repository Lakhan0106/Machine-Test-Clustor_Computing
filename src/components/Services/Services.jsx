import React from 'react'
import './Services.css'

const Services = () => {
  return (
    <div id="menu" className="services">
      <h2>Our Menu</h2>
      <p className="services-subtitle">Freshly prepared, full of flavor, made with love ❤️</p>

      <div className="services-list">
        <ul>
          <li>🍕 Margherita Pizza</li>
          <li>🍔 Classic Veggie Burger</li>
          <li>🍝 Pasta Alfredo</li>
          <li>🥗 Caesar Salad</li>
          <li>🍛 Paneer Butter Masala</li>
          <li>🍹 Fresh Lime Mojito</li>
          <li>🍨 Chocolate Brownie Sundae</li>
        </ul>
      </div>
    </div>
  )
}

export default Services
