import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, remove, set, update } from "firebase/database";
import { db } from "../../firebase";
import "./styles/roomBorrowing.css";

const initialForm = {
  roomName: "",
  building: "",
  roomType: "Classroom",
  capacity: "",
  facilities: "",
};

function RoomManager() {
  const [rooms, setRooms] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [searchText, setSearchText] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const roomsRef = ref(db, "roomBorrowingSystem/rooms");

    const unsubscribe = onValue(roomsRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setRooms([]);
        return;
      }

      const roomList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      roomList.sort((a, b) => a.roomName.localeCompare(b.roomName));
      setRooms(roomList);
    });

    return () => unsubscribe();
  }, []);

  const filteredRooms = useMemo(() => {
    return rooms.filter((room) => {
      const searchValue = searchText.toLowerCase();

      return (
        room.roomName?.toLowerCase().includes(searchValue) ||
        room.building?.toLowerCase().includes(searchValue) ||
        room.roomType?.toLowerCase().includes(searchValue) ||
        room.status?.toLowerCase().includes(searchValue)
      );
    });
  }, [rooms, searchText]);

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
      !formData.roomName.trim() ||
      !formData.building.trim() ||
      !formData.capacity ||
      Number(formData.capacity) <= 0
    ) {
      setMessage("Please complete all required fields.");
      return;
    }

    try {
      const roomsRef = ref(db, "roomBorrowingSystem/rooms");
      const newRoomRef = push(roomsRef);

      await set(newRoomRef, {
        roomName: formData.roomName.trim(),
        building: formData.building.trim(),
        roomType: formData.roomType,
        capacity: Number(formData.capacity),
        facilities: formData.facilities.trim(),
        status: "Available",
        createdAt: new Date().toISOString(),
        updatedAt: "",
      });

      setFormData(initialForm);
      setMessage("Room added successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to add room.");
    }
  };

  const handleStatusUpdate = async (room, newStatus) => {
    const roomRef = ref(db, `roomBorrowingSystem/rooms/${room.id}`);

    await update(roomRef, {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });

    setMessage(`${room.roomName} updated to ${newStatus}.`);
  };

  const handleDelete = async (roomId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this room?"
    );

    if (!confirmDelete) return;

    const roomRef = ref(db, `roomBorrowingSystem/rooms/${roomId}`);
    await remove(roomRef);
  };

  return (
    <div className="rb-app">
      <div className="rb-section-heading">
        <div>
          <h2>Room Manager</h2>
          <p>Add rooms and manage room availability.</p>
        </div>

        <div className="rb-count-card">
          <span>{rooms.length}</span>
          <small>Total Rooms</small>
        </div>
      </div>

      <form className="rb-form" onSubmit={handleSubmit}>
        <div className="rb-form-grid">
          <label>
            Room Name *
            <input
              type="text"
              name="roomName"
              placeholder="Example: Room 301"
              value={formData.roomName}
              onChange={handleChange}
            />
          </label>

          <label>
            Building *
            <input
              type="text"
              name="building"
              placeholder="Example: IT Building"
              value={formData.building}
              onChange={handleChange}
            />
          </label>

          <label>
            Room Type
            <select
              name="roomType"
              value={formData.roomType}
              onChange={handleChange}
            >
              <option value="Classroom">Classroom</option>
              <option value="Laboratory">Laboratory</option>
              <option value="Conference Room">Conference Room</option>
              <option value="AVR">AVR</option>
              <option value="Gym">Gym</option>
            </select>
          </label>

          <label>
            Capacity *
            <input
              type="number"
              name="capacity"
              min="1"
              placeholder="Example: 40"
              value={formData.capacity}
              onChange={handleChange}
            />
          </label>

          <label className="rb-full">
            Facilities
            <textarea
              name="facilities"
              rows="3"
              placeholder="Example: Projector, aircon, whiteboard"
              value={formData.facilities}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="rb-form-message">{message}</p>}

        <button className="rb-submit-btn" type="submit">
          Add Room
        </button>
      </form>

      <section className="rb-controls">
        <input
          type="text"
          placeholder="Search room name, building, room type, or status..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
      </section>

      <section className="rb-room-grid">
        {filteredRooms.length === 0 ? (
          <div className="rb-empty-state">
            <h3>No rooms found</h3>
            <p>Add rooms first or change your search keyword.</p>
          </div>
        ) : (
          filteredRooms.map((room) => (
            <article key={room.id} className="rb-room-card">
              <div className="rb-room-top">
                <div>
                  <span className="rb-room-type">{room.roomType}</span>
                  <h3>{room.roomName}</h3>
                  <p>{room.building}</p>
                </div>

                <span
                  className={`rb-status ${String(room.status)
                    .replace(" ", "-")
                    .toLowerCase()}`}
                >
                  {room.status}
                </span>
              </div>

              <div className="rb-info-grid">
                <p>
                  <strong>Capacity:</strong> {room.capacity}
                </p>
                <p>
                  <strong>Facilities:</strong> {room.facilities || "-"}
                </p>
              </div>

              <div className="rb-action-row">
                {["Available", "Unavailable", "Maintenance"].map((status) => (
                  <button
                    key={status}
                    className="rb-btn rb-btn-status"
                    type="button"
                    onClick={() => handleStatusUpdate(room, status)}
                  >
                    {status}
                  </button>
                ))}

                <button
                  className="rb-btn rb-btn-danger"
                  type="button"
                  onClick={() => handleDelete(room.id)}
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

export default RoomManager;