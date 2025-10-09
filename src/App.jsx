import React from 'react';
import HomePage from './pages/HomePage.jsx';
import Header from './components/Header/Header.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main id="main">
        <HomePage />
      </main>

    </>
  );
}
