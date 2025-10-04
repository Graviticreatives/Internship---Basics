import React from 'react'
import { Link } from 'react-router-dom'

export default function Landing(){
  return (
    <div>
      <section className="hero">
        <h1>Ideas to Interface — fast.</h1>
        <p>We build responsive, accessible, and performance‑first websites.</p>
        <Link className="btn" to="/contact">Get a free brief</Link>
      </section>

      <section id="features" className="grid">
        <article className="card"><h3>Design → Code</h3><p>Pixel‑accurate builds from Figma.</p></article>
        <article className="card"><h3>Performance</h3><p>Optimized assets, fonts, and CSS.</p></article>
        <article className="card"><h3>Accessible</h3><p>Keyboard‑friendly and inclusive.</p></article>
        <article className="card"><h3>Process</h3><p>Plan, build, review, iterate.</p></article>
      </section>

      <section id="process" className="steps">
        <h2>How we work</h2>
        <ol>
          <li><strong>Brief:</strong> Understand goals, users, and constraints.</li>
          <li><strong>Build:</strong> Mobile‑first, production‑ready code.</li>
          <li><strong>Refine:</strong> Review, test, and ship fast.</li>
        </ol>
      </section>
    </div>
  )
}
