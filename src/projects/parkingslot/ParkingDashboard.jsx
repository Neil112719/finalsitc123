import { useEffect, useMemo, useState } from "react";
import { onValue, ref } from "firebase/database";
import { db } from "../../firebase";
import "./styles/parkingSlot.css";

function ParkingDashboard() {
  const [slots, setSlots] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [areaFilter, setAreaFilter] = useState("All");

  useEffect(() => {
    const slotsRef = ref(db, "parkingSlotMonitor/slots");

    const unsubscribe = onValue(slotsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setSlots([]);
        return;
      }

      const slotList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      slotList.sort((a, b) => a.slotNumber.localeCompare(b.slotNumber));
      setSlots(slotList);
    });

    return () => unsubscribe();
  }, []);

  const areas = useMemo(() => {
    const uniqueAreas = new Set(slots.map((slot) => slot.area));
    return ["All", ...Array.from(uniqueAreas)];
  }, [slots]);

  const summary = useMemo(() => {
    return {
      total: slots.length,
      available: slots.filter((slot) => slot.status === "Available").length,
      occupied: slots.filter((slot) => slot.status === "Occupied").length,
      reserved: slots.filter((slot) => slot.status === "Reserved").length,
      maintenance: slots.filter((slot) => slot.status === "Maintenance").length,
    };
  }, [slots]);

  const filteredSlots = useMemo(() => {
    return slots.filter((slot) => {
      const matchesStatus =
        statusFilter === "All" || slot.status === statusFilter;

      const matchesArea = areaFilter === "All" || slot.area === areaFilter;

      return matchesStatus && matchesArea;
    });
  }, [slots, statusFilter, areaFilter]);

  return (
    <div className="ps-app">
      <div className="ps-section-heading">
        <div>
          <h2>Parking Monitor</h2>
          <p>View real-time parking slot availability.</p>
        </div>
      </div>

      <section className="ps-summary-grid">
        <div className="ps-summary-card">
          <span>{summary.total}</span>
          <small>Total</small>
        </div>

        <div className="ps-summary-card">
          <span>{summary.available}</span>
          <small>Available</small>
        </div>

        <div className="ps-summary-card">
          <span>{summary.occupied}</span>
          <small>Occupied</small>
        </div>

        <div className="ps-summary-card">
          <span>{summary.reserved}</span>
          <small>Reserved</small>
        </div>

        <div className="ps-summary-card">
          <span>{summary.maintenance}</span>
          <small>Maintenance</small>
        </div>
      </section>

      <section className="ps-controls ps-monitor-controls">
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Available">Available</option>
          <option value="Occupied">Occupied</option>
          <option value="Reserved">Reserved</option>
          <option value="Maintenance">Maintenance</option>
        </select>

        <select
          value={areaFilter}
          onChange={(event) => setAreaFilter(event.target.value)}
        >
          {areas.map((area) => (
            <option key={area} value={area}>
              {area}
            </option>
          ))}
        </select>
      </section>

      <section className="ps-dashboard-grid">
        {filteredSlots.length === 0 ? (
          <div className="ps-empty-state">
            <h3>No parking slots found</h3>
            <p>Add parking slots first or change your filters.</p>
          </div>
        ) : (
          filteredSlots.map((slot) => (
            <article
              key={slot.id}
              className={`ps-dashboard-slot ${String(slot.status)
                .replace(" ", "-")
                .toLowerCase()}`}
            >
              <span>{slot.slotNumber}</span>
              <h3>{slot.status}</h3>
              <p>{slot.area}</p>
              <small>{slot.vehicleType}</small>

              {slot.status === "Occupied" && (
                <div className="ps-dashboard-vehicle">
                  <strong>{slot.plateNumber || "No Plate"}</strong>
                  <small>{slot.driverName || "No Driver"}</small>
                </div>
              )}
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default ParkingDashboard;