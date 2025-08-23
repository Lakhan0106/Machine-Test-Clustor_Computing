import React, { useState } from 'react';
import './Contact.css';
import mail_icon from '../../assets/mail_icon.svg';
import location_icon from '../../assets/location_icon.svg';
import call_icon from '../../assets/call_icon.svg';

const Contact = () => {
  const [result, setResult] = useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");

    const formData = new FormData(event.target);
    formData.append("access_key", "5999b106-478d-437b-bcea-fe9f477c7bc6");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("✅ Thank you! Your request has been sent.");
        event.target.reset();
      } else {
        console.log("Error", data);
        setResult("❌ " + data.message);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setResult("❌ Something went wrong. Please try again.");
    }
  };

  return (
    <div id="contact" className="contact">
      <div className="contact-title">
        <h1>Contact Us</h1>
      </div>

      <div className="contact-section">
        {/* Left Side */}
        <div className="contact-left">
          <h1>We’d love to hear from you!</h1>
          <p>Have a question, want to book a table, or order food?  
             Get in touch with us and we’ll be happy to help. 🍴</p>

          <div className="contact-details">
            <div className="contact-detail">
              <img src={mail_icon} alt="" /> 
              <p>foodie.restaurant@gmail.com</p>
            </div>
            <div className="contact-detail">
              <img src={call_icon} alt="" /> 
              <p>+91-9876543210</p>
            </div>
            <div className="contact-detail">
              <img src={location_icon} alt="" /> 
              <p>Central Avenue, Nagpur, Maharashtra, India</p>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <form onSubmit={onSubmit} className="contact-right">
          <label>Your Name</label>
          <input type="text" placeholder="Enter Your Name" name="name" required />
          
          <label>Your Email</label>
          <input type="email" placeholder="Enter Your Email" name="email" required />
          
          <label>Your Message</label>
          <textarea name="message" rows="6" placeholder="Write your message here..." required></textarea>
          
          <button type="submit" className="contact-submit">Send Message</button>
          <p className="form-result">{result}</p>
        </form>
      </div>
    </div>
  );
};

export default Contact;
