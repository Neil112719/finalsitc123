import { useEffect, useMemo, useState } from "react";
import { get, onValue, push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/eventRegistration.css";

const initialForm = {
  participantName: "",
  email: "",
  contactNumber: "",
  courseOrDepartment: "",
};

function generateRegistrationCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `REG-${randomNumber}`;
}

function EventRegister() {
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState("");
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [registrationCode, setRegistrationCode] = useState("");

  useEffect(() => {
    const eventsRef = ref(db, "eventRegistrationApp/events");

    const unsubscribe = onValue(eventsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setEvents([]);
        return;
      }

      const eventList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      eventList.sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate));
      setEvents(eventList);
    });

    return () => unsubscribe();
  }, []);

  const openEvents = useMemo(() => {
    return events.filter((eventItem) => eventItem.status === "Open");
  }, [events]);

  const selectedEvent = useMemo(() => {
    return events.find((eventItem) => eventItem.id === selectedEventId);
  }, [events, selectedEventId]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const getRegistrationCount = async (eventId) => {
    const registrationsRef = ref(db, "eventRegistrationApp/registrations");
    const snapshot = await get(registrationsRef);
    const data = snapshot.val();

    if (!data) return 0;

    return Object.values(data).filter(
      (registration) => registration.eventId === eventId
    ).length;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !selectedEventId ||
      !formData.participantName.trim() ||
      !formData.email.trim() ||
      !formData.contactNumber.trim()
    ) {
      setMessage("Please select an event and complete all required fields.");
      return;
    }

    try {
      const registrationCount = await getRegistrationCount(selectedEventId);

      if (registrationCount >= Number(selectedEvent.capacity)) {
        setMessage("Registration failed. This event is already full.");
        return;
      }

      const newRegistrationCode = generateRegistrationCode();
      const registrationsRef = ref(db, "eventRegistrationApp/registrations");
      const newRegistrationRef = push(registrationsRef);

      await set(newRegistrationRef, {
        registrationCode: newRegistrationCode,
        eventId: selectedEvent.id,
        eventCode: selectedEvent.eventCode,
        eventTitle: selectedEvent.eventTitle,
        eventDate: selectedEvent.eventDate,
        eventTime: selectedEvent.eventTime,
        location: selectedEvent.location,
        participantName: formData.participantName.trim(),
        email: formData.email.trim(),
        contactNumber: formData.contactNumber.trim(),
        courseOrDepartment: formData.courseOrDepartment.trim(),
        status: "Registered",
        createdAt: new Date().toISOString(),
        updatedAt: "",
      });

      setFormData(initialForm);
      setSelectedEventId("");
      setRegistrationCode(newRegistrationCode);
      setMessage("Registration successful.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to register for event.");
    }
  };

  return (
    <div className="er-app">
      <div className="er-section-heading">
        <div>
          <h2>Event Registration</h2>
          <p>Select an open event and register as a participant.</p>
        </div>
      </div>

      <form className="er-form" onSubmit={handleSubmit}>
        <div className="er-form-grid">
          <label className="er-full">
            Select Event *
            <select
              value={selectedEventId}
              onChange={(event) => setSelectedEventId(event.target.value)}
            >
              <option value="">Choose an event</option>
              {openEvents.map((eventItem) => (
                <option key={eventItem.id} value={eventItem.id}>
                  {eventItem.eventTitle} - {eventItem.eventDate}
                </option>
              ))}
            </select>
          </label>

          {selectedEvent && (
            <div className="er-selected-event er-full">
              <strong>{selectedEvent.eventTitle}</strong>
              <span>
                {selectedEvent.eventDate} • {selectedEvent.eventTime} •{" "}
                {selectedEvent.location}
              </span>
              <small>Capacity: {selectedEvent.capacity}</small>
            </div>
          )}

          <label>
            Participant Name *
            <input
              type="text"
              name="participantName"
              placeholder="Example: Juan Dela Cruz"
              value={formData.participantName}
              onChange={handleChange}
            />
          </label>

          <label>
            Email *
            <input
              type="email"
              name="email"
              placeholder="Example: juan@email.com"
              value={formData.email}
              onChange={handleChange}
            />
          </label>

          <label>
            Contact Number *
            <input
              type="text"
              name="contactNumber"
              placeholder="Example: 09123456789"
              value={formData.contactNumber}
              onChange={handleChange}
            />
          </label>

          <label>
            Course / Department
            <input
              type="text"
              name="courseOrDepartment"
              placeholder="Example: BSIT 3A"
              value={formData.courseOrDepartment}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="er-form-message">{message}</p>}

        {registrationCode && (
          <div className="er-receipt">
            <span>Your Registration Code</span>
            <strong>{registrationCode}</strong>
          </div>
        )}

        <button className="er-submit-btn" type="submit">
          Register
        </button>
      </form>
    </div>
  );
}

export default EventRegister;