import React from 'react'
import { Link } from 'react-router'
import './Home.css'

export default function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Discover Delicious Recipes & Plan Your Meals
          </h1>
          <p className="hero-subtitle">
            Your personal kitchen companion for effortless meal planning and cooking inspiration
          </p>
          <div className="hero-buttons">
            <Link to="/recipes" className="btn btn-primary">
              Browse Recipes
            </Link>
            <Link to="/meal-planner" className="btn btn-secondary">
              Plan Your Week
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🍳</div>
            <h3>Diverse Recipes</h3>
            <p>Explore thousands of recipes from cuisines around the world</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Meal Planning</h3>
            <p>Plan your weekly meals effortlessly and stay organized</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🛒</div>
            <h3>Smart Lists</h3>
            <p>Auto-generate shopping lists based on your meal plans</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">❤️</div>
            <h3>Save Favorites</h3>
            <p>Bookmark your favorite recipes for quick access anytime</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready to Get Started?</h2>
          <p>Join thousands of home cooks making meal planning easier</p>
          <Link to="/login" className="btn btn-large">
            Get Started Free
          </Link>
        </div>
      </section>
    </div>
  )
}
