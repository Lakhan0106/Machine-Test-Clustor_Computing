import React from 'react'
import './Hero.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'

// Import food images
import item1 from '../../assets/item1.jpg'
import item2 from '../../assets/item2.jpg'
import item3 from '../../assets/item3.jpg'
import item4 from '../../assets/item4.jpg'

const Hero = () => {
  return (
    <div id='home' className='hero'>

      <div className="hero-content">
        <h1>Welcome to <span>Foodie Delight</span></h1>
        <p>Delicious meals, cozy vibes, and unforgettable taste in every bite.</p>

        <div className="hero-action">
          <div className="hero-menu">
            <AnchorLink className='anchor-link' offset={50} href='#menu'>View Menu</AnchorLink>
          </div>
          <div className="hero-reserve">
            <AnchorLink className='anchor-link' offset={50} href='#contact'>Book a Table</AnchorLink>
          </div>
        </div>
      </div>

      <div className="hero-images">
        <div className="img-card"><img src={item1} alt="Delicious Dish 1" /></div>
        <div className="img-card"><img src={item2} alt="Delicious Dish 2" /></div>
        <div className="img-card"><img src={item3} alt="Delicious Dish 3" /></div>
        <div className="img-card"><img src={item4} alt="Delicious Dish 4" /></div>
      </div>
    </div>
  )
}

export default Hero
