import React from "react";
import { Link } from "react-router-dom";
import "./LandingPage.css";

const LandingPage = () => {
  const features = [
    {
      icon: "fas fa-search",
      title: "Find Expert Lawyers",
      description:
        "Browse through verified lawyers specializing in various legal domains",
    },
    {
      icon: "fas fa-clock",
      title: "Instant Consultation",
      description:
        "Get immediate legal advice through video calls or chat sessions",
    },
    {
      icon: "fas fa-shield-alt",
      title: "Verified Professionals",
      description:
        "All lawyers are verified and have valid practicing certificates",
    },
    {
      icon: "fas fa-dollar-sign",
      title: "Transparent Pricing",
      description: "Clear pricing structure with no hidden charges or fees",
    },
    {
      icon: "fas fa-mobile-alt",
      title: "Mobile Friendly",
      description: "Access legal consultation services from anywhere, anytime",
    },
    {
      icon: "fas fa-headset",
      title: "24/7 Support",
      description: "Round-the-clock customer support for all your queries",
    },
  ];

  const stats = [
    { number: "10,000+", label: "Happy Clients" },
    { number: "500+", label: "Expert Lawyers" },
    { number: "50+", label: "Legal Categories" },
    { number: "99%", label: "Success Rate" },
  ];

  return (
    <div className="landing-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Get Expert Legal Advice in Minutes</h1>
          <p>
            Connect with verified lawyers and get professional legal
            consultation for all your legal needs. From criminal law to
            corporate matters, we've got you covered.
          </p>
          <div className="hero-buttons">
            <Link to="/signup" className="btn btn-primary">
              <i className="fas fa-user-plus"></i>
              Get Started
            </Link>
            <Link to="/categories" className="btn btn-secondary">
              <i className="fas fa-search"></i>
              Browse Lawyers
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2>Why Choose LegalKart?</h2>
          <div className="grid grid-3">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <i className={feature.icon}></i>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <h3>{stat.number}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <h2>How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Choose Your Category</h3>
              <p>Select the legal category that matches your problem</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Find a Lawyer</h3>
              <p>Browse through verified lawyers in your chosen category</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Book Consultation</h3>
              <p>Schedule a consultation and get expert legal advice</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Get Legal Help?</h2>
          <p>
            Join thousands of satisfied clients who have found the right legal
            solution through LegalKart
          </p>
          <div className="cta-buttons">
            <Link to="/signup" className="btn btn-primary">
              <i className="fas fa-user-plus"></i>
              Sign Up Now
            </Link>
            <Link to="/login" className="btn btn-secondary">
              <i className="fas fa-sign-in-alt"></i>
              Login
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
