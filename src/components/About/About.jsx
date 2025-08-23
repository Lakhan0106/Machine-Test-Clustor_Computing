import React from 'react'
import './About.css'
import aboutImg from '../../assets/item1.jpg' 

const About = () => {
    return (
        <div id="about" className="about">
            <div className="about-content">
                <h2>About Us</h2>
                <p>
                    At <span>Foodie Delight</span>, we believe food is more than just a meal -
                    it's an experience. With fresh ingredients, authentic flavors, and a cozy
                    atmosphere, we bring you dishes that make every moment memorable.
                </p>
                <p>
                    Whether you're here for a family dinner, a date night, or just to satisfy
                    your cravings, our chefs are dedicated to serving happiness on every plate.
                </p>
                <button onClick={() => window.location.href = "#menu"} className="about-btn">
                    Explore Menu
                </button>
            </div>

            <div className="about-image">
                <img src={aboutImg} alt="About our restaurant" />
            </div>
        </div>
    )
}

export default About
