import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <i className="fas fa-gavel"></i>
              <span>LegalKart</span>
            </div>
            <p>
              Connecting people with qualified legal professionals for expert
              consultation and guidance.
            </p>
            <div className="social-links">
              <a href="#" className="social-link">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" className="social-link">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/categories">Categories</Link>
              </li>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/signup">Sign Up</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Legal Categories</h3>
            <ul>
              <li>
                <Link to="/lawyers/criminal">Criminal Law</Link>
              </li>
              <li>
                <Link to="/lawyers/civil">Civil Law</Link>
              </li>
              <li>
                <Link to="/lawyers/corporate">Corporate Law</Link>
              </li>
              <li>
                <Link to="/lawyers/family">Family Law</Link>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h3>Contact Info</h3>
            <div className="contact-info">
              <p>
                <i className="fas fa-phone"></i> +1 (555) 123-4567
              </p>
              <p>
                <i className="fas fa-envelope"></i> support@legalkart.com
              </p>
              <p>
                <i className="fas fa-map-marker-alt"></i> 123 Legal Street, Law
                City
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2024 LegalKart. All rights reserved.</p>
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
