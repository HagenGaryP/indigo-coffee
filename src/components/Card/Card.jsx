import React from 'react';
import './card.css';

export default function Card({ title, description, imgSrc, imgAlt = '' }) {

  return (
    <article class="card">
      {imgSrc ? (
        <img
          className="card-img-top"
          src={imgSrc}
          alt={imgAlt}
          loading="lazy"
        />
      ) : (
        <div className="card-img-top card-img-placeholder" aria-hidden="true" />
      )}

      <div class="card-body">
        <h3 class="card-title">
          {title}
        </h3>
        <p class="card-text">
          {description}
        </p>
      </div>
    </article>
  )
}
