import React from 'react'
import '../CSS/Navbar.css'
import { ShoppingCart, CircleUserRound } from 'lucide-react'

const Navbar = () => {
  return (
    <div className="navbar-wrapper">
      <nav className="navbar navbar-expand-lg riwaaz-navbar">
        <div className="container">
          <a className="navbar-brand riwaaz-logo" href="#">
            Riwaaz <span>Couture</span>
          </a>

          <button
            className="navbar-toggler custom-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 riwaaz-menu">
              <li className="nav-item">
                <a className="nav-link active" href="#">Home</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">Shop</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">Collections</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">Bridal</a>
              </li>

              <li className="nav-item">
                <a className="nav-link offers-link" href="#">Offers</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">About Us</a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="#">Contact</a>
              </li>
            </ul>

            <div className="navbar-icons">
              <button className="nav-icon-btn">
                <ShoppingCart size={21} />
                <span className="cart-badge">0</span>
              </button>

              <button className="nav-icon-btn">
                <CircleUserRound size={22} />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Navbar