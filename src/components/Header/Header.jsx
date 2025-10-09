import React from 'react';

export default function Header() {
  return (
    // ToDo: adjust classNames as needed - making names more detailed for now
    <header className="header-container">
      <div className="header-brand-container">
        <a className="header-brand-text" href="/">
          Indigo Coffee Co.
        </a>
      </div>
      <nav className="header-nav" aria-label="Main">
        <ul className="header-nav-list">
          <li className="header-nav-item">
            <a className="header-nav-link" href="/about">
              About
            </a>
          </li>
        </ul>
        <ul className="header-nav-list">
          <li className="header-nav-item">
            <a className="header-nav-link" href="/products">
              Products
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
