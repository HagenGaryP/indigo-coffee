import React from "react";
export default function HomePage() {
  return (
    <>
      <section className="section home-hero">
        <div className="page-container">
          <h1 className="home-hero-title">Indigo Coffee Co.</h1>
          <p className="home-hero-description">
            Small-batch coffee, masterfully roasted, for your enjoyment. Locally
            available, here in Hauppauge, NY.
          </p>
          <div className="home-hero-actions">
            <a className="btn" href="/products">
              Explore blends
            </a>
            <a className="btn btn-outline" href="/about">
              Our story
            </a>
          </div>
          <div className="home-hero-media" aria-hidden="true">
            <img
              className="home-hero-media-img"
              src="/img/beans-960.jpg"
              srcSet="/img/beans-640.jpg 640w, /img/beans-960.jpg 960w, /img/beans-1280.jpg 1280w"
              sizes="(min-width: 1024px) 36vw, (min-width: 768px) 40vw, 100vw"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-container home-highlights">
          <h2 className="home-highlights-title">What makes us unique</h2>
          <ul className="home-highlights-list">
            <li>
              <strong>Roasted in micro-batches:</strong> consistent flavor, peak
              freshness.
            </li>
            <li>
              <strong>Responsible sourcing:</strong> traceable lots, paid above
              fair-trade.
            </li>
            <li>
              <strong>Thoughtful profiles:</strong> light to medium roasts that
              honor origin.
            </li>
            <li>
              <strong>Community first:</strong> local events, brewing classes,
              and collabs.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
