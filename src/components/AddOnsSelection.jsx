import { useState } from "react";
import projector from "../assets/Projector.jpg";
import speaker from "../assets/Speaker.jpg";
import microphone from "../assets/Microphone.jpg";
import whiteboard from "../assets/Whiteboard.jpg";
import signage from "../assets/Signage.jpg";

export default function AddOnsSelection() {
  const addOns = [
    { name: "Projectors", cost: 200, img: projector },
    { name: "Speaker", cost: 35, img: speaker },
    { name: "Microphones", cost: 45, img: microphone },
    { name: "Whiteboards", cost: 80, img: whiteboard },
    { name: "Signage", cost: 80, img: signage },
  ];

  const [quantities, setQuantities] = useState(Array(addOns.length).fill(0));

  const increment = (i) => {
    const updated = [...quantities];
    updated[i]++;
    setQuantities(updated);
  };

  const decrement = (i) => {
    const updated = [...quantities];
    if (updated[i] > 0) updated[i]--;
    setQuantities(updated);
  };

  const totalCost = addOns.reduce(
    (sum, item, i) => sum + item.cost * quantities[i],
    0
  );

  return (
    <div className="section">
      <h2 className="section-title">Add-ons Selection</h2>
      <div className="card-container">
        {addOns.map((item, i) => (
          <div className="card" key={i}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>${item.cost}</p>
            <div className="quantity-controls">
              <button onClick={() => decrement(i)}>-</button>
              <span>{quantities[i]}</span>
              <button onClick={() => increment(i)}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className="total">Total Cost: ${totalCost}</div>
    </div>
  );
}
