import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/logo.png'
import instagram_icon from '../Assets/instagram_icon.png'
import pintester_icon from '../Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footerlogo">
        <img src={footer_logo} alt="" />
        <p>Shopper</p>
      </div>
      <ul className="footer-links">
        <li>Comapny</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Contact</li>
      </ul>
        <div className="footer-social-icon">
            <div className="footer-icons-container">
                <img src={instagram_icon} alt="" srcset="" />
            </div>
            <div className="footer-icons-container">
                <img src={pintester_icon} alt="" srcset="" />
            </div>
            <div className="footer-icons-container">
                <img src={whatsapp_icon} alt="" srcset="" />
            </div>
        </div>
        <div className="footer-copyright">
            <hr/>
            <p>Copyright @ 2024 - Allrights Reserved</p>
        </div>
    </div>
  )
}

export default Footer
