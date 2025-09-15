import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      <section className="about-page">
        <h2>About Personal Finance Tracker</h2>
        <p>
          Manage your income, expenses, and savings effectively with this intuitive tool designed to help you gain control over your finances.
        </p>

        <div className="about-features">
          <div className="feature-card">
            <h3>📈 Financial Insights</h3>
            <p>Get smart tips to improve your budgeting habits.</p>
          </div>
          <div className="feature-card">
            <h3>🔔 Alerts & Reminders</h3>
            <p>Stay on track with timely notifications.</p>
          </div>
          <div className="feature-card">
            <h3>🔒 Data Security</h3>
            <p>Your data is safely encrypted and never shared.</p>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default About;



