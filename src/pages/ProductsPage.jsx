import React from "react";
import Card from "../components/Card/Card.jsx";
import usePageMeta from "../hooks/usePageMeta.js";

// Mock data for Products
const PRODUCTS = [
  {
    slug: "indigo-dawn",
    title: "Indigo Dawn",
    description: "Light roast - Citrus, floral, honey",
  },
  {
    slug: "midnight-roast",
    title: "Midnight Roast",
    description: "Medium-dark - Cocoa, cherry, almond",
  },
  {
    slug: "tide-and-timber",
    title: "Tide & Timber",
    description: "Medium - Caramel, stone fruit, brown sugar",
  },
  {
    slug: "indigo-special",
    title: "The Indigo Special",
    description: "Light roast - Citrus, floral, honey, clove",
  },
  {
    slug: "medium-roast",
    title: "Medium Roast",
    description: "Medium-dark - Cocoa, almond",
  },
  {
    slug: "indigo-plateau",
    title: "Indigo Plateau",
    description: "Light roast - Caramel, stone fruit, brown sugar, almond",
  },
];

// ProductsPage content
export default function ProductsPage() {
  usePageMeta(
    "Products — Indigo Coffee Co.",
    "Explore our signature blends: light, medium, and seasonal micro-batch roasts."
  );

  return (
    <section className="section">
      <div className="page-container">
        <h1>Products</h1>
        <p>Signature blends</p>

        <div className="grid">
          {PRODUCTS.map((p) => (
            <Card
              key={p.slug}
              to={`/products/${p.slug}`}
              title={p.title}
              description={p.description}
              imgSrc="/img/beans-960.jpg"
              imgAlt="Small-batch roasted coffee beans"
              srcSet="/img/beans-640.jpg 640w, /img/beans-960.jpg 960w, /img/beans-1280.jpg 1280w"
              sizes="(min-width: 1200px) 300px, (min-width: 768px) 260px, 100vw"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
