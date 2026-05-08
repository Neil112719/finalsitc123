import { useEffect, useMemo, useState } from "react";
import { ref, onValue, push, set, update } from "firebase/database";
import { db } from "../../firebase";

function AdminReservation() {
  const [resources, setResources] = useState([]);
  const [reservations, setReservations] = useState([]);

  const [resourceForm, setResourceForm] = useState({
    name: "",
    type: "",
    capacity: "",
  });

  const [editingResourceId, setEditingResourceId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("pending");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const resourcesRef = ref(db, "resources");

    const unsubscribe = onValue(resourcesRef, (snapshot) => {
      if (!snapshot.exists()) {
        setResources([]);
        return;
      }

      const data = snapshot.val();

      const formattedResources = Object.keys(data).map((key) => ({
        id: key,
        ...data[key],
      }));

      setResources(formattedResources);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const reservationsRef = ref(db, "reservations");

    const unsubscribe = onValue(reservationsRef, (snapshot) => {
      if (!snapshot.exists()) {
        setReservations([]);
        return;
      }

      const data = snapshot.val();

      const formattedReservations = Object.keys(data)
        .map((key) => ({
          id: key,
          ...data[key],
        }))
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

      setReservations(formattedReservations);
    });

    return () => unsubscribe();
  }, []);

  const filteredReservations = useMemo(() => {
    if (statusFilter === "all") return reservations;

    return reservations.filter(
      (reservation) => reservation.status === statusFilter
    );
  }, [reservations, statusFilter]);

  const handleResourceChange = (field, value) => {
    setResourceForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetResourceForm = () => {
    setResourceForm({
      name: "",
      type: "",
      capacity: "",
    });
    setEditingResourceId(null);
  };

  const saveResource = async () => {
    const name = resourceForm.name.trim();
    const type = resourceForm.type.trim();
    const capacity = Number(resourceForm.capacity) || 0;

    setMessage("");

    if (!name || !type) {
      setMessage("Please enter resource name and type.");
      return;
    }

    try {
      if (editingResourceId) {
        await update(ref(db, `resources/${editingResourceId}`), {
          name,
          type,
          capacity,
          updatedAt: new Date().toISOString(),
        });

        setMessage("Resource updated.");
      } else {
        const newResourceRef = push(ref(db, "resources"));

        await set(newResourceRef, {
          name,
          type,
          capacity,
          isActive: true,
          createdAt: new Date().toISOString(),
        });

        setMessage("Resource added.");
      }

      resetResourceForm();
    } catch (error) {
      console.error(error);
      setMessage("Failed to save resource.");
    }
  };

  const startEditResource = (resource) => {
    setEditingResourceId(resource.id);
    setResourceForm({
      name: resource.name || "",
      type: resource.type || "",
      capacity: resource.capacity || "",
    });
  };

  const toggleResourceStatus = async (resource) => {
    try {
      await update(ref(db, `resources/${resource.id}`), {
        isActive: resource.isActive === false ? true : false,
        updatedAt: new Date().toISOString(),
      });

      setMessage("Resource status updated.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to update resource status.");
    }
  };

  const updateReservationStatus = async (reservation, status) => {
    try {
      await update(ref(db, `reservations/${reservation.reservationCode}`), {
        status,
        updatedAt: new Date().toISOString(),
      });

      setMessage(`${reservation.reservationCode} marked as ${status}.`);
    } catch (error) {
      console.error(error);
      setMessage("Failed to update reservation.");
    }
  };

  const formatDate = (value) => {
    if (!value) return "N/A";

    return new Date(value).toLocaleString("en-PH", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <main className="reservation-admin-page">
      <section className="reservation-card">
        <h2>Admin Reservation Management</h2>

        <div className="reservation-filter-row">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="declined">Declined</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
            <option value="all">All Reservations</option>
          </select>
        </div>

        {message && <p className="reservation-message">{message}</p>}
      </section>

      <section className="reservation-grid-layout">
        <div className="reservation-card">
          <h2>Reservations</h2>

          {filteredReservations.length === 0 ? (
            <div className="reservation-empty-box">No reservations found.</div>
          ) : (
            <div className="reservation-list">
              {filteredReservations.map((reservation) => (
                <article
                  className="reservation-list-card"
                  key={reservation.reservationCode}
                >
                  <div className="reservation-list-header">
                    <h3>{reservation.reservationCode}</h3>
                    <span className={`reservation-status ${reservation.status}`}>
                      {reservation.status}
                    </span>
                  </div>

                  <p>
                    Customer: <strong>{reservation.customerName}</strong>
                  </p>
                  <p>
                    Contact: <strong>{reservation.contactNumber}</strong>
                  </p>
                  <p>
                    Resource: <strong>{reservation.resourceName}</strong>
                  </p>
                  <p>
                    Date: <strong>{reservation.reservationDate}</strong>
                  </p>
                  <p>
                    Time:{" "}
                    <strong>
                      {reservation.startTime} - {reservation.endTime}
                    </strong>
                  </p>
                  <p>
                    Created: <strong>{formatDate(reservation.createdAt)}</strong>
                  </p>

                  {reservation.notes && (
                    <p>
                      Notes: <strong>{reservation.notes}</strong>
                    </p>
                  )}

                  <div className="reservation-action-group">
                    <button
                      onClick={() =>
                        updateReservationStatus(reservation, "approved")
                      }
                    >
                      Approve
                    </button>

                    <button
                      className="reservation-warning-btn"
                      onClick={() =>
                        updateReservationStatus(reservation, "declined")
                      }
                    >
                      Decline
                    </button>

                    <button
                      className="reservation-secondary-btn"
                      onClick={() =>
                        updateReservationStatus(reservation, "completed")
                      }
                    >
                      Complete
                    </button>

                    <button
                      className="reservation-danger-btn"
                      onClick={() =>
                        updateReservationStatus(reservation, "cancelled")
                      }
                    >
                      Cancel
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="reservation-card">
          <h2>{editingResourceId ? "Edit Resource" : "Add Resource"}</h2>

          <div className="reservation-resource-form">
            <input
              type="text"
              placeholder="Resource name"
              value={resourceForm.name}
              onChange={(e) => handleResourceChange("name", e.target.value)}
            />

            <input
              type="text"
              placeholder="Type e.g. Table, Room, Lab"
              value={resourceForm.type}
              onChange={(e) => handleResourceChange("type", e.target.value)}
            />

            <input
              type="number"
              placeholder="Capacity"
              value={resourceForm.capacity}
              onChange={(e) => handleResourceChange("capacity", e.target.value)}
            />

            <button onClick={saveResource}>
              {editingResourceId ? "Save Changes" : "Add Resource"}
            </button>

            {editingResourceId && (
              <button
                className="reservation-secondary-btn"
                onClick={resetResourceForm}
              >
                Cancel Edit
              </button>
            )}
          </div>

          <h2 className="reservation-subtitle">Resources</h2>

          <div className="reservation-resource-grid">
            {resources.map((resource) => (
              <div className="reservation-resource-card" key={resource.id}>
                <h3>{resource.name}</h3>
                <p>Type: {resource.type}</p>
                <p>Capacity: {resource.capacity || "N/A"}</p>
                <p>
                  Status: {resource.isActive === false ? "Inactive" : "Active"}
                </p>

                <div className="reservation-action-group">
                  <button onClick={() => startEditResource(resource)}>
                    Edit
                  </button>

                  <button
                    className="reservation-secondary-btn"
                    onClick={() => toggleResourceStatus(resource)}
                  >
                    {resource.isActive === false ? "Enable" : "Disable"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default AdminReservation;