import React from 'react';
import './header.css';
import { NavLink } from 'react-router-dom';

export default function Header() {
  return (
    // ToDo: adjust classNames as needed - making names more detailed for now
    <header className="header-container">
      <div className="header-brand-container page-container">
        <NavLink className="header-brand-text" to="/">
          Indigo Coffee Co.
        </NavLink>

        <nav className="header-nav" aria-label="Main">
          <ul className="header-nav-list">
            <li className="header-nav-item">
              <NavLink className="header-nav-link" to="/about" aria-disabled="true">
                About
              </NavLink>
            </li>
            <li className="header-nav-item">
              <NavLink className="header-nav-link" to="/products" aria-disabled="true">
                Products
              </NavLink>
            </li>
            <li className="header-nav-item">
              <NavLink className="header-nav-link" to="/contact" aria-disabled="true">
                Contact Us
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
