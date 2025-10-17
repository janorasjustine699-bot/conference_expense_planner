import { Link } from "react-router-dom";
import "./Navbar.css";

export default function Navbar({ onShowDetails }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-light custom-navbar">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          Conference Expense Planner
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/venue">
                Venue
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/addons">
                Add-ons
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/meals">
                Meals
              </Link>
            </li>
          </ul>

          <button className="btn btn-warning ms-3" onClick={onShowDetails}>
            Show Details
          </button>
        </div>
      </div>
    </nav>
  );
}
