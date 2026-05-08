import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, remove, set, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/parkingSlot.css";

const initialForm = {
  slotNumber: "",
  area: "",
  vehicleType: "Car",
};

function ParkingManager() {
  const [slots, setSlots] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");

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

  const filteredSlots = useMemo(() => {
    return slots.filter((slot) => {
      const searchValue = searchText.toLowerCase();

      return (
        slot.slotNumber?.toLowerCase().includes(searchValue) ||
        slot.area?.toLowerCase().includes(searchValue) ||
        slot.vehicleType?.toLowerCase().includes(searchValue) ||
        slot.status?.toLowerCase().includes(searchValue)
      );
    });
  }, [slots, searchText]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!formData.slotNumber.trim() || !formData.area.trim()) {
      setMessage("Please complete all required fields.");
      return;
    }

    try {
      const slotsRef = ref(db, "parkingSlotMonitor/slots");
      const newSlotRef = push(slotsRef);

      await set(newSlotRef, {
        slotNumber: formData.slotNumber.trim(),
        area: formData.area.trim(),
        vehicleType: formData.vehicleType,
        status: "Available",
        plateNumber: "",
        driverName: "",
        updatedAt: new Date().toISOString(),
        createdAt: new Date().toISOString(),
      });

      setFormData(initialForm);
      setMessage("Parking slot added successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to add parking slot.");
    }
  };

  const handleStatusUpdate = async (slot, newStatus) => {
    const plateNumber =
      newStatus === "Occupied"
        ? window.prompt("Enter plate number:", slot.plateNumber || "")
        : "";

    const driverName =
      newStatus === "Occupied"
        ? window.prompt("Enter driver name:", slot.driverName || "")
        : "";

    const slotRef = ref(db, `parkingSlotMonitor/slots/${slot.id}`);

    await update(slotRef, {
      status: newStatus,
      plateNumber: newStatus === "Occupied" ? plateNumber || "" : "",
      driverName: newStatus === "Occupied" ? driverName || "" : "",
      updatedAt: new Date().toISOString(),
    });

    const logsRef = ref(db, "parkingSlotMonitor/logs");
    const newLogRef = push(logsRef);

    await set(newLogRef, {
      slotId: slot.id,
      slotNumber: slot.slotNumber,
      area: slot.area,
      vehicleType: slot.vehicleType,
      status: newStatus,
      plateNumber: newStatus === "Occupied" ? plateNumber || "" : "",
      driverName: newStatus === "Occupied" ? driverName || "" : "",
      createdAt: new Date().toISOString(),
    });

    setMessage(`${slot.slotNumber} updated to ${newStatus}.`);
  };

  const handleDelete = async (slotId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this parking slot?"
    );

    if (!confirmDelete) return;

    const slotRef = ref(db, `parkingSlotMonitor/slots/${slotId}`);
    await remove(slotRef);
  };

  return (
    <div className="ps-app">
      <div className="ps-section-heading">
        <div>
          <h2>Manage Parking Slots</h2>
          <p>Add slots and update parking availability.</p>
        </div>

        <div className="ps-count-card">
          <span>{slots.length}</span>
          <small>Total Slots</small>
        </div>
      </div>

      <form className="ps-form" onSubmit={handleSubmit}>
        <div className="ps-form-grid">
          <label>
            Slot Number *
            <input
              type="text"
              name="slotNumber"
              placeholder="Example: A-01"
              value={formData.slotNumber}
              onChange={handleChange}
            />
          </label>

          <label>
            Area / Zone *
            <input
              type="text"
              name="area"
              placeholder="Example: Basement A"
              value={formData.area}
              onChange={handleChange}
            />
          </label>

          <label>
            Vehicle Type
            <select
              name="vehicleType"
              value={formData.vehicleType}
              onChange={handleChange}
            >
              <option value="Car">Car</option>
              <option value="Motorcycle">Motorcycle</option>
              <option value="Van">Van</option>
              <option value="PWD">PWD</option>
            </select>
          </label>
        </div>

        {message && <p className="ps-form-message">{message}</p>}

        <button className="ps-submit-btn" type="submit">
          Add Parking Slot
        </button>
      </form>

      <section className="ps-controls">
        <input
          type="text"
          placeholder="Search slot, area, vehicle type, or status..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      <section className="ps-slot-list">
        {filteredSlots.length === 0 ? (
          <div className="ps-empty-state">
            <h3>No parking slots found</h3>
            <p>Add parking slots first or change your search keyword.</p>
          </div>
        ) : (
          filteredSlots.map((slot) => (
            <article key={slot.id} className="ps-slot-card">
              <div className="ps-slot-top">
                <div>
                  <span className="ps-slot-number">{slot.slotNumber}</span>
                  <h3>{slot.area}</h3>
                  <p>{slot.vehicleType}</p>
                </div>

                <span
                  className={`ps-status ${String(slot.status)
                    .replace(" ", "-")
                    .toLowerCase()}`}
                >
                  {slot.status}
                </span>
              </div>

              {slot.status === "Occupied" && (
                <div className="ps-vehicle-box">
                  <p>
                    <strong>Plate:</strong> {slot.plateNumber || "-"}
                  </p>
                  <p>
                    <strong>Driver:</strong> {slot.driverName || "-"}
                  </p>
                </div>
              )}

              <div className="ps-action-row">
                {["Available", "Occupied", "Reserved", "Maintenance"].map(
                  (status) => (
                    <button
                      key={status}
                      className="ps-btn ps-btn-status"
                      type="button"
                      onClick={() => handleStatusUpdate(slot, status)}
                    >
                      {status}
                    </button>
                  )
                )}

                <button
                  className="ps-btn ps-btn-danger"
                  type="button"
                  onClick={() => handleDelete(slot.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </div>
  );
}

export default ParkingManager;