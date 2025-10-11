import React from 'react';
import './card.css';

export default function Card({ title, description }) {

  return (
    <article class="card">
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
