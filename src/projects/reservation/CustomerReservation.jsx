import { useEffect, useState } from "react";
import { ref, onValue, get, set } from "firebase/database";
import { db } from "../../firebase";

function CustomerReservation() {
  const [resources, setResources] = useState([]);
  const [form, setForm] = useState({
    customerName: "",
    contactNumber: "",
    email: "",
    resourceId: "",
    reservationDate: "",
    startTime: "",
    endTime: "",
    numberOfGuests: "",
    notes: "",
  });

  const [message, setMessage] = useState("");
  const [reservationCode, setReservationCode] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const resourcesRef = ref(db, "resources");

    const unsubscribe = onValue(resourcesRef, (snapshot) => {
      if (!snapshot.exists()) {
        setResources([]);
        return;
      }

      const data = snapshot.val();

      const formattedResources = Object.keys(data)
        .map((key) => ({
          id: key,
          ...data[key],
        }))
        .filter((resource) => resource.isActive !== false);

      setResources(formattedResources);
    });

    return () => unsubscribe();
  }, []);

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const generateReservationCode = () => {
    return `RSV${Math.floor(100000 + Math.random() * 900000)}`;
  };

  const checkReservationCodeExists = async (code) => {
    const snapshot = await get(ref(db, `reservations/${code}`));
    return snapshot.exists();
  };

  const generateUniqueReservationCode = async () => {
    let code = generateReservationCode();
    let exists = await checkReservationCodeExists(code);

    while (exists) {
      code = generateReservationCode();
      exists = await checkReservationCodeExists(code);
    }

    return code;
  };

  const hasScheduleConflict = async (resourceId, date, startTime, endTime) => {
    const snapshot = await get(ref(db, "reservations"));

    if (!snapshot.exists()) return false;

    const data = snapshot.val();

    const reservations = Object.keys(data).map((key) => data[key]);

    return reservations.some((reservation) => {
      const sameResource = reservation.resourceId === resourceId;
      const sameDate = reservation.reservationDate === date;
      const activeStatus = ["pending", "approved"].includes(reservation.status);

      const timeOverlap =
        startTime < reservation.endTime && endTime > reservation.startTime;

      return sameResource && sameDate && activeStatus && timeOverlap;
    });
  };

  const submitReservation = async (e) => {
    e.preventDefault();

    setMessage("");
    setReservationCode("");

    if (
      !form.customerName.trim() ||
      !form.contactNumber.trim() ||
      !form.resourceId ||
      !form.reservationDate ||
      !form.startTime ||
      !form.endTime
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    if (form.startTime >= form.endTime) {
      setMessage("End time must be later than start time.");
      return;
    }

    const selectedResource = resources.find(
      (resource) => resource.id === form.resourceId
    );

    if (!selectedResource) {
      setMessage("Selected resource was not found.");
      return;
    }

    try {
      setLoading(true);

      const conflict = await hasScheduleConflict(
        form.resourceId,
        form.reservationDate,
        form.startTime,
        form.endTime
      );

      if (conflict) {
        setMessage("This resource is already reserved for that time slot.");
        return;
      }

      const code = await generateUniqueReservationCode();

      const reservationData = {
        reservationCode: code,
        customerName: form.customerName.trim(),
        contactNumber: form.contactNumber.trim(),
        email: form.email.trim(),
        resourceId: selectedResource.id,
        resourceName: selectedResource.name,
        resourceType: selectedResource.type || "",
        reservationDate: form.reservationDate,
        startTime: form.startTime,
        endTime: form.endTime,
        numberOfGuests: Number(form.numberOfGuests) || 1,
        notes: form.notes.trim(),
        status: "pending",
        createdAt: new Date().toISOString(),
        updatedAt: "",
      };

      await set(ref(db, `reservations/${code}`), reservationData);

      setReservationCode(code);
      setMessage("Reservation submitted successfully.");

      setForm({
        customerName: "",
        contactNumber: "",
        email: "",
        resourceId: "",
        reservationDate: "",
        startTime: "",
        endTime: "",
        numberOfGuests: "",
        notes: "",
      });
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit reservation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="reservation-customer-page">
      <section className="reservation-card reservation-form-card">
        <h2>Create Reservation</h2>
        <p>Fill in the reservation details below.</p>

        {resources.length === 0 && (
          <div className="reservation-empty-box">
            No active resources available. Please ask the admin to add one.
          </div>
        )}

        <form onSubmit={submitReservation}>
          <div className="reservation-form-grid">
            <input
              type="text"
              placeholder="Customer name *"
              value={form.customerName}
              onChange={(e) => handleChange("customerName", e.target.value)}
            />

            <input
              type="text"
              placeholder="Contact number *"
              value={form.contactNumber}
              onChange={(e) => handleChange("contactNumber", e.target.value)}
            />

            <input
              type="email"
              placeholder="Email optional"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />

            <select
              value={form.resourceId}
              onChange={(e) => handleChange("resourceId", e.target.value)}
            >
              <option value="">Select resource *</option>
              {resources.map((resource) => (
                <option key={resource.id} value={resource.id}>
                  {resource.name}{" "}
                  {resource.capacity ? `(Capacity: ${resource.capacity})` : ""}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={form.reservationDate}
              onChange={(e) => handleChange("reservationDate", e.target.value)}
            />

            <input
              type="number"
              placeholder="Guests / users"
              min="1"
              value={form.numberOfGuests}
              onChange={(e) => handleChange("numberOfGuests", e.target.value)}
            />

            <input
              type="time"
              value={form.startTime}
              onChange={(e) => handleChange("startTime", e.target.value)}
            />

            <input
              type="time"
              value={form.endTime}
              onChange={(e) => handleChange("endTime", e.target.value)}
            />
          </div>

          <textarea
            placeholder="Notes or special request optional"
            value={form.notes}
            onChange={(e) => handleChange("notes", e.target.value)}
          />

          <button className="reservation-submit-btn" disabled={loading}>
            {loading ? "Submitting..." : "Submit Reservation"}
          </button>
        </form>

        {message && <p className="reservation-message">{message}</p>}

        {reservationCode && (
          <div className="reservation-ticket">
            <span>Your Reservation Code</span>
            <strong>{reservationCode}</strong>
            <p>Please save this code for reference.</p>
          </div>
        )}
      </section>
    </main>
  );
}

export default CustomerReservation;