import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, remove, set, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/eventRegistration.css";

const initialForm = {
  eventTitle: "",
  eventDate: "",
  eventTime: "",
  location: "",
  category: "Seminar",
  capacity: "",
  description: "",
};

function generateEventCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `EVT-${randomNumber}`;
}

function EventCreator() {
  const [events, setEvents] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");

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

      eventList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setEvents(eventList);
    });

    return () => unsubscribe();
  }, []);

  const filteredEvents = useMemo(() => {
    return events.filter((event) => {
      const searchValue = searchText.toLowerCase();

      return (
        event.eventCode?.toLowerCase().includes(searchValue) ||
        event.eventTitle?.toLowerCase().includes(searchValue) ||
        event.location?.toLowerCase().includes(searchValue) ||
        event.category?.toLowerCase().includes(searchValue)
      );
    });
  }, [events, searchText]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (
      !formData.eventTitle.trim() ||
      !formData.eventDate ||
      !formData.eventTime ||
      !formData.location.trim() ||
      !formData.capacity ||
      Number(formData.capacity) <= 0
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    try {
      const eventsRef = ref(db, "eventRegistrationApp/events");
      const newEventRef = push(eventsRef);
      const eventCode = generateEventCode();

      await set(newEventRef, {
        eventCode,
        eventTitle: formData.eventTitle.trim(),
        eventDate: formData.eventDate,
        eventTime: formData.eventTime,
        location: formData.location.trim(),
        category: formData.category,
        capacity: Number(formData.capacity),
        description: formData.description.trim(),
        status: "Open",
        createdAt: new Date().toISOString(),
        updatedAt: "",
      });

      setFormData(initialForm);
      setMessage(`Event created successfully. Code: ${eventCode}`);
    } catch (error) {
      console.error(error);
      setMessage("Failed to create event.");
    }
  };

  const handleStatusUpdate = async (eventItem, newStatus) => {
    const eventRef = ref(db, `eventRegistrationApp/events/${eventItem.id}`);

    await update(eventRef, {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });

    setMessage(`${eventItem.eventTitle} updated to ${newStatus}.`);
  };

  const handleDelete = async (eventId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmDelete) return;

    const eventRef = ref(db, `eventRegistrationApp/events/${eventId}`);
    await remove(eventRef);
  };

  return (
    <div className="er-app">
      <div className="er-section-heading">
        <div>
          <h2>Create Event</h2>
          <p>Add events that participants can register for.</p>
        </div>

        <div className="er-count-card">
          <span>{events.length}</span>
          <small>Total Events</small>
        </div>
      </div>

      <form className="er-form" onSubmit={handleSubmit}>
        <div className="er-form-grid">
          <label className="er-full">
            Event Title *
            <input
              type="text"
              name="eventTitle"
              placeholder="Example: Web Development Seminar"
              value={formData.eventTitle}
              onChange={handleChange}
            />
          </label>

          <label>
            Event Date *
            <input
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
            />
          </label>

          <label>
            Event Time *
            <input
              type="time"
              name="eventTime"
              value={formData.eventTime}
              onChange={handleChange}
            />
          </label>

          <label>
            Location *
            <input
              type="text"
              name="location"
              placeholder="Example: AVR Room"
              value={formData.location}
              onChange={handleChange}
            />
          </label>

          <label>
            Category
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Seminar">Seminar</option>
              <option value="Workshop">Workshop</option>
              <option value="Competition">Competition</option>
              <option value="Meeting">Meeting</option>
              <option value="School Event">School Event</option>
              <option value="Community Event">Community Event</option>
            </select>
          </label>

          <label>
            Capacity *
            <input
              type="number"
              name="capacity"
              min="1"
              placeholder="Example: 50"
              value={formData.capacity}
              onChange={handleChange}
            />
          </label>

          <label className="er-full">
            Description
            <textarea
              name="description"
              rows="4"
              placeholder="Describe the event..."
              value={formData.description}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="er-form-message">{message}</p>}

        <button className="er-submit-btn" type="submit">
          Create Event
        </button>
      </form>

      <section className="er-controls">
        <input
          type="text"
          placeholder="Search event code, title, location, or category..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      <section className="er-event-list">
        {filteredEvents.length === 0 ? (
          <div className="er-empty-state">
            <h3>No events found</h3>
            <p>Create an event first or change your search keyword.</p>
          </div>
        ) : (
          filteredEvents.map((eventItem) => (
            <article key={eventItem.id} className="er-event-card">
              <div className="er-event-top">
                <div>
                  <span className="er-event-code">{eventItem.eventCode}</span>
                  <h3>{eventItem.eventTitle}</h3>
                  <p>
                    {eventItem.eventDate} • {eventItem.eventTime} •{" "}
                    {eventItem.location}
                  </p>
                </div>

                <span
                  className={`er-status ${String(eventItem.status)
                    .replace(" ", "-")
                    .toLowerCase()}`}
                >
                  {eventItem.status}
                </span>
              </div>

              <div className="er-info-grid">
                <p>
                  <strong>Category:</strong> {eventItem.category}
                </p>
                <p>
                  <strong>Capacity:</strong> {eventItem.capacity}
                </p>
                <p>
                  <strong>Description:</strong> {eventItem.description || "-"}
                </p>
              </div>

              <div className="er-action-row">
                <button
                  className="er-btn er-btn-open"
                  type="button"
                  onClick={() => handleStatusUpdate(eventItem, "Open")}
                >
                  Open
                </button>

                <button
                  className="er-btn er-btn-closed"
                  type="button"
                  onClick={() => handleStatusUpdate(eventItem, "Closed")}
                >
                  Closed
                </button>

                <button
                  className="er-btn er-btn-cancelled"
                  type="button"
                  onClick={() => handleStatusUpdate(eventItem, "Cancelled")}
                >
                  Cancelled
                </button>

                <button
                  className="er-btn er-btn-danger"
                  type="button"
                  onClick={() => handleDelete(eventItem.id)}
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

export default EventCreator;