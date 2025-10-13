import React from 'react';
import './header.css';
import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    <header className="header-container">
      <a className="skip-link" href="#main">
        Skip to main content
      </a>
      <div className="header-brand-container page-container">
        <NavLink className="header-brand-text" to="/">
          Indigo Coffee Co.
        </NavLink>

        <nav className="header-nav" aria-label="Main">
          <ul className="header-nav-list">
            <li className="header-nav-item">
              <NavLink className="header-nav-link" to="/about">
                About
              </NavLink>
            </li>
            <li className="header-nav-item">
              <NavLink className="header-nav-link" to="/products">
                Products
              </NavLink>
            </li>
            <li className="header-nav-item">
              <NavLink className="header-nav-link" to="/contact">
                Contact Us
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
