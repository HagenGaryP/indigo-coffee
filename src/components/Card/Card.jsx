import React, { useId } from 'react';
import './card.css';
import { Link } from 'react-router-dom';

export default function Card({ title, description, imgSrc, imgAlt = '', srcSet, sizes, to }) {
  const titleId = useId();

  const media = imgSrc ? (
    <img
      className="card-img-top"
      src={imgSrc}
      alt={imgAlt}
      loading="lazy"
      decoding="async"
    />
  ) :(
    <div className="card-img-top card-img-placeholder" aria-hidden="true" />
  );

  return (
    <article className="card" aria-labelledby={titleId}>
      {/* {imgSrc ? (
        <picture>
          <img
            className="card-img-top"
            src={imgSrc}
            srcSet={srcSet}
            sizes={sizes}
            alt={imgAlt}
            loading="lazy"
          />
        </picture>
      ) : (
        <div className="card-img-top card-img-placeholder" aria-hidden="true" />
      )} */}

      <Link
        to={to}
        className="card-link"
        aria-labelledby={titleId}
      >
        {media}
        <div className="card-body">
          <h3 className="card-title">
            {title}
          </h3>
          <p className="card-text">
            {description}
          </p>
        </div>
      </Link>
    </article>
  )
}
