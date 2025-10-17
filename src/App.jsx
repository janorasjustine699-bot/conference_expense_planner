import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import VenueSelection from "./components/VenueSelection";
import AddOnsSelection from "./components/AddOnsSelection";
import MealsSelection from "./components/MealsSelection";
import SummaryModal from "./components/SummaryModal";
import "./App.css";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [summaryData, setSummaryData] = useState([]);

  const handleShowDetails = () => {
    // Example data; replace with your real selected items later
    const exampleData = [
      { name: "Conference Room (Capacity:15)", unitCost: 1500, quantity: 3, total: 4500 },
      { name: "Auditorium Hall (Capacity:200)", unitCost: 5500, quantity: 2, total: 11000 },
      { name: "Small Meeting Room (Capacity:5)", unitCost: 800, quantity: 1, total: 800 },
      { name: "Projectors", unitCost: 200, quantity: 4, total: 800 },
      { name: "Speaker", unitCost: 35, quantity: 4, total: 140 },
      { name: "Microphones", unitCost: 45, quantity: 2, total: 90 },
      { name: "Whiteboards", unitCost: 80, quantity: 1, total: 80 },
      { name: "High Tea", unitCost: 25, quantity: 50, total: 1250 },
      { name: "Dinner", unitCost: 70, quantity: 50, total: 3500 },
    ];
    setSummaryData(exampleData);
    setShowModal(true);
  };

  return (
    <Router>
      <Navbar onShowDetails={handleShowDetails} />

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/venue"
          element={
            <>
              <VenueSelection />
              <AddOnsSelection />
              <MealsSelection />
            </>
          }
        />
      </Routes>

      <SummaryModal
        show={showModal}
        onClose={() => setShowModal(false)}
        summaryData={summaryData}
      />
    </Router>
  );
}
