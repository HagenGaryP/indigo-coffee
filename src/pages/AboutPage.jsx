import React from "react";
import usePageMeta from "../hooks/usePageMeta";

export default function AboutPage() {
  usePageMeta(
    "About — Indigo Coffee Co.",
    "Our story: small-batch roasting, responsible sourcing, and our Hauppauge community."
  );

  return (
    <section className="section">
      <div className="page-container">
        <h1>About Indigo Coffee Co.</h1>
        <p className="muted">
          We are a small-batch, sustainability-minded roaster focused on flavor
          and community. Beans are sourced responsibly and roasted locally each
          week.
        </p>
        <p>
          From careful sourcing to meticulous roasting profiles, our goal is a
          cup that is bright, balanced, and memorable—served by people who love
          coffee as much as you do.
        </p>
      </div>
    </section>
  );
}
