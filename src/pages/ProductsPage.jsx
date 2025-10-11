import React from "react";
import Card from "../components/Card/Card.jsx";

// Mock data for Products
const PRODUCTS = [
  { title: 'Indigo Dawn', description: 'Light roast - Citrus, floral, honey' },
  { title: 'Midnight Roast', description: 'Medium-dark - Cocoa, cherry, almond' },
  { title: 'Tide & Timber', description: 'Medium - Caramel, stone fruit, brown sugar' },
  { title: 'The Indigo Special', description: 'Light roast - Citrus, floral, honey, clove' },
  { title: 'Medium Roast', description: 'Medium-dark - Cocoa, almond' },
  { title: 'Indigo Plateau', description: 'Light roast - Caramel, stone fruit, brown sugar, almond' },
]

export default function ProductsPage() {
  return (
    <section className="section">
      <div className="page-container">
        <h1>
          Products
        </h1>
        <p>
          Signature blends
        </p>

        <div className="grid">
          {PRODUCTS.map(p => (
            <Card
              key={p.title}
              title={p.title}
              description={p.description}
              imgSrc="/img/small-batch-coffee.jpeg"
              imgAlt="Small-batch roasted coffee beans"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
