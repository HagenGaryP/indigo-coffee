import React from 'react';
import './header.css';

export default function Header() {
  return (
    // ToDo: adjust classNames as needed - making names more detailed for now
    <header className="header-container">
      <div className="header-brand-container">
        <a className="header-brand-text" href="/">
          Indigo Coffee Co.
        </a>

        <nav className="header-nav" aria-label="Main">
          <ul className="header-nav-list">
            <li className="header-nav-item">
              <a className="header-nav-link" href="#" aria-disabled="true">
                About
              </a>
            </li>
            <li className="header-nav-item">
              <a className="header-nav-link" href="#" aria-disabled="true">
                Products
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
