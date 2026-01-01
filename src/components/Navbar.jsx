import React from "react";
import { Link } from "react-router";
import "../Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="logo">
          <h2>Recipe & Meal Planner</h2>
        </Link>
      </div>

      <div className="navbar-center">
        <ul className="nav-links">
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/recipes">Recipes</Link>
          </li>

          <li>
            <Link to="/meal-planner">Meal Planner</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
      </div>

      <div className="navbar-right">
        <Link to="/login" className="login-button">
          <button>Login</button>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
