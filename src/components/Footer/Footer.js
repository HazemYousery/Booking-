// src/components/Footer/Footer.js
import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h3>Voyago</h3>
            <p>Your trusted travel companion for discovering the world's most amazing places and creating unforgettable memories.</p>
            <div className="social-links">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-instagram"></i></a>
              <a href="#"><i className="fab fa-pinterest"></i></a>
            </div>
          </div>
          <div className="footer-column">
            <h3>Explore</h3>
            <ul>
              <li><a href="#">Destinations</a></li>
              <li><a href="#">Attractions</a></li>
              <li><a href="#">Travel Guides</a></li>
              <li><a href="#">Special Offers</a></li>
              <li><a href="#">Seasonal Deals</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Information</h3>
            <ul>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Help Center</a></li>
            </ul>
          </div>
          <div className="footer-column">
            <h3>Contact</h3>
            <ul>
              <li><i className="fas fa-map-marker-alt"></i> 123 Travel Street, Tourism City</li>
              <li><i className="fas fa-phone"></i> +1 (123) 456-7890</li>
              <li><i className="fas fa-envelope"></i> info@voyago.com</li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2023 Voyago. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;