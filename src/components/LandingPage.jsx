import { Link } from "react-router-dom";
import "./LandingPage.css";
import backgroundImage from "../assets/background.jpg";

export default function LandingPage() {
  return (
    <div
      className="landing-page"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="overlay">
        <div className="landing-content">
          <h1>Conference Expense Planner</h1>
          <p>Plan your next major event with us!</p>
          <Link to="/venue" className="btn-start">
            Get Started
          </Link>
        </div>

        <div className="company-info">
          <h2>Welcome to Janora’s Solutions</h2>
          <p>
            Your trusted partner in simplifying conference and event planning. 
            We provide seamless, user-friendly tools to manage venues, meals, 
            and add-ons with efficiency and elegance.
          </p>
        </div>
      </div>
    </div>
  );
}
