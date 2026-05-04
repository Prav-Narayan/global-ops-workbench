import { useState } from "react";

function CounterPage() {
  const shipments = [
    { id: "PLN100", status: "Delayed" },
    { id: "PLN101", status: "In Transit" },
    { id: "PLN102", status: "Delivered" },
    { id: "PLN103", status: "Delayed" },
  ];

  const [filter, setFilter] = useState<
    "All" | "Delayed" | "Delivered"
  >("All");

  let filteredShipments = shipments;

  if (filter !== "All") {
    filteredShipments = shipments.filter(
      (shipment) => shipment.status === filter
    );
  }

  return (
    <div>
      <button onClick={() => setFilter("All")}>
        All
      </button>

      <button
        onClick={() => setFilter("Delayed")}
      >
        Delayed
      </button>

      <button
        onClick={() => setFilter("Delivered")}
      >
        Delivered
      </button>

      {filteredShipments.map((shipment) => (
        <p key={shipment.id}>
          {shipment.id} - {shipment.status}
        </p>
      ))}
    </div>
  );
}

export default CounterPage;