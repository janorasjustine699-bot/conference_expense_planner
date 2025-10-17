import VenueSelection from "./Components/VenueSelection";
import AddOnsSelection from "./Components/AddOnsSelection";
import MealsSelection from "./Components/MealsSelection";

export default function ProductSelection() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Conference Expense Planner</h1>
      <VenueSelection />
      <AddOnsSelection />
      <MealsSelection />
    </div>
  );
}
