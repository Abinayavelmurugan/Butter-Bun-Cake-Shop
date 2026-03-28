import React from 'react';
import './Footer.css';
import { assets } from '../../assets/frontend_assets/assets';

const Footer = () => {
  return (
    <div className='footer' id='footer'>
        <div className="footer-content">
            <div className="footer-content-left">
              <img src={assets.logo} className='footer-logo' alt="" />
              <h1>Butter Bun</h1>
              <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
              </div>
            </div>
            
            <div className="footer-content-center">
            <h2>Company</h2>
                <ul>
                    <li>Home</li>
                    <li>About us</li>
                    <li>Delivery</li>
                    <li>Privacy policy</li>
                </ul>
            </div>
            <div className="footer-content-right">
                <h2>GET IN TOUCH</h2>
                <ul>
                    <li>+918825903667</li>
                    <li>butterbun1010@gmail.com</li>
                </ul>

            </div>
           
        </div>
        <div className="footer-map">
        <iframe
  title="Butter Bun Cake Shop Location"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3922.3607094454815!2d76.99810767480153!3d10.550920589584475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba83be5ba4f4a69%3A0x2b9f87dbf75e0459!2sBUTTER%20BUN%20CAKE%20SHOP!5e0!3m2!1sen!2sin!4v1746612059483!5m2!1sen!2sin"
  width="100%"
  height="250"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
/>

        </div>
        <hr />
        <div className="footer-copyright">Copyright 2025 @ ButterBun.com - All Right Reserved.</div>
      
    </div>
  )
}

export default Footer
