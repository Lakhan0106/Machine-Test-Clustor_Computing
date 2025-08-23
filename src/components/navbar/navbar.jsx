import React, { useState } from 'react'
import './Navbar.css'
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { Link } from "react-router-dom";
const Navbar = () => {
  const [menu, setMenu] = useState("home")

  return (
    <div className='navbar'>
      <h1 className="logo">DeliCious</h1>

      <ul className='nav-menu'>
        <li>
          <AnchorLink className='anchor-link' href='#home'>
            <p onClick={() => setMenu("home")}>Home</p>
          </AnchorLink>
        </li>

        <li>
          <AnchorLink className='anchor-link' offset={50} href='#about'>
            <p onClick={() => setMenu("about")}>About Us</p>
          </AnchorLink>
        </li>

        <li>
          <AnchorLink className='anchor-link' offset={50} href='#menu'>
            <p onClick={() => setMenu("menu")}>Menu</p>
          </AnchorLink>
        </li>

        <li>
          <AnchorLink className='anchor-link' offset={50} href='#contact'>
            <p onClick={() => setMenu("contact")}>Contact</p>
          </AnchorLink>
        </li>
      </ul>

      <div className="nav-connect">

        <button>
          <Link to="/login" className='gradient-button'>Login</Link>
        </button>

      </div>
    </div>
  )
}

export default Navbar
