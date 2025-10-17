import React from "react";
import "./SummaryModal.css";

export default function SummaryModal({ show, onClose, summaryData }) {
  if (!show) return null;

  const totalEventCost = summaryData.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="modal-overlay">
      <div className="summary-modal">
        <h2 className="summary-title">TOTAL COST FOR THE EVENT</h2>
        <h1 className="summary-total">${totalEventCost.toLocaleString()}</h1>

        <div className="table-wrapper">
          <table className="summary-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Unit Cost</th>
                <th>Quantity</th>
                <th>Total Cost</th>
              </tr>
            </thead>
            <tbody>
              {summaryData.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>${item.unitCost}</td>
                  <td>{item.quantity}</td>
                  <td>${item.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <button className="close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
