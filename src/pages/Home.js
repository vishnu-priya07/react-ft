import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <section className="hero">
      <h1>Take Control of Your Finances</h1>
      <p>Track your <strong>income</strong>, monitor <strong>expenses</strong>, and visualize your <strong>financial health</strong> with ease.</p>
      <Link to="/tracker" className="cta-btn">Get Started</Link>

      <div className="features">
        <div className="feature-card">
          <h3>📊 Detailed Reports</h3>
          <p>Analyze your spending patterns with interactive charts and insights.</p>
        </div>
        <div className="feature-card">
          <h3>🔒 Secure Data</h3>
          <p>Your financial data is encrypted and protected.</p>
        </div>
        <div className="feature-card">
          <h3>🌐 Anywhere Access</h3>
          <p>Use it across devices and never miss tracking an expense.</p>
        </div>
      </div>

      <div className="testimonials">
        <h3>What Our Users Say</h3>
        <blockquote>"This app transformed how I manage my finances!"</blockquote>
        <blockquote>"Simple, intuitive, and incredibly helpful!"</blockquote>
      </div>
    </section>
  );
};

export default Home;
