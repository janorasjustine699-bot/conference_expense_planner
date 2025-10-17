import { useState } from "react";
import conferenceRoom from "../assets/ConferenceRoom.jpg";
import auditoriumHall from "../assets/AuditoriumHall.jpg";
import presentationRoom from "../assets/PresentationRoom.jpg";
import largeMeetingRoom from "../assets/LargeMeetingRoom.jpg";
import smallMeetingRoom from "../assets/SmallMeetingRoom.jpg";

export default function VenueSelection() {
  const rooms = [
    { name: "Conference Room (Capacity:15)", cost: 1500, img: conferenceRoom },
    { name: "Auditorium Hall (Capacity:200)", cost: 5500, img: auditoriumHall },
    { name: "Presentation Room (Capacity:50)", cost: 3500, img: presentationRoom },
    { name: "Large Meeting Room (Capacity:10)", cost: 1000, img: largeMeetingRoom },
    { name: "Small Meeting Room (Capacity:5)", cost: 800, img: smallMeetingRoom },
  ];

  const [quantities, setQuantities] = useState(Array(rooms.length).fill(0));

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

  const totalCost = rooms.reduce(
    (sum, room, i) => sum + room.cost * quantities[i],
    0
  );

  return (
    <div className="section">
      <h2 className="section-title">Venue Room Selection</h2>
      <div className="card-container">
        {rooms.map((room, i) => (
          <div className="card" key={i}>
            <img src={room.img} alt={room.name} />
            <h3>{room.name}</h3>
            <p>${room.cost}</p>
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
