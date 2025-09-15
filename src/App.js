import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Tracker from "./pages/Tracker";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <header>
          <nav className="navbar">
            <div className="logo-container">
              <img src="/image.png" alt="PFT Logo" className="PFT-logo" />
              <span className="logo-text">PFT</span>
            </div>
            <ul className="nav-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/tracker">Tracker</Link></li>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/signup">Signup</Link></li>
            </ul>
          </nav>
        </header>

        <main className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/tracker" element={<Tracker />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>© 2025 Personal Finance Tracker | Designed with ❤️</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
