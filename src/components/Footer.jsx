import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-section">
          <h4>Recipe App</h4>
          <p>Discover and save delicious recipes with beautiful food photos.</p>
        </div>
        <div className="footer-section">
          <h4>Quick Links</h4>
          <nav className="footer-links">
            <Link to="/menu">Menu</Link>
            <Link to="/gallery">More Photos</Link>
            <Link to="/saved">Saved Recipes</Link>
          </nav>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: support@recipeapp.com</p>
          <p>Phone: +1 (555) 123-4567</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {year} Recipe App. All rights reserved. | Made with ❤️ for food lovers.
        </p>
      </div>
    </footer>
  )
}

