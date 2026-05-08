import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/roomBorrowing.css";

const initialForm = {
  borrowerName: "",
  contactNumber: "",
  organization: "",
  purpose: "",
  borrowDate: "",
  startTime: "",
  endTime: "",
};

function generateRequestCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `ROOM-${randomNumber}`;
}

function RoomBorrowRequest() {
  const [rooms, setRooms] = useState([]);
  const [selectedRoomId, setSelectedRoomId] = useState("");
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [requestCode, setRequestCode] = useState("");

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

  const availableRooms = useMemo(() => {
    return rooms.filter((room) => room.status === "Available");
  }, [rooms]);

  const selectedRoom = useMemo(() => {
    return rooms.find((room) => room.id === selectedRoomId);
  }, [rooms, selectedRoomId]);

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
      !selectedRoomId ||
      !formData.borrowerName.trim() ||
      !formData.contactNumber.trim() ||
      !formData.purpose.trim() ||
      !formData.borrowDate ||
      !formData.startTime ||
      !formData.endTime
    ) {
      setMessage("Please select a room and complete all required fields.");
      return;
    }

    if (formData.startTime >= formData.endTime) {
      setMessage("End time must be later than start time.");
      return;
    }

    try {
      const newRequestCode = generateRequestCode();
      const requestsRef = ref(db, "roomBorrowingSystem/requests");
      const newRequestRef = push(requestsRef);

      await set(newRequestRef, {
        requestCode: newRequestCode,
        roomId: selectedRoom.id,
        roomName: selectedRoom.roomName,
        building: selectedRoom.building,
        roomType: selectedRoom.roomType,
        borrowerName: formData.borrowerName.trim(),
        contactNumber: formData.contactNumber.trim(),
        organization: formData.organization.trim(),
        purpose: formData.purpose.trim(),
        borrowDate: formData.borrowDate,
        startTime: formData.startTime,
        endTime: formData.endTime,
        status: "Pending",
        staffRemarks: "",
        createdAt: new Date().toISOString(),
        updatedAt: "",
        completedAt: "",
      });

      setFormData(initialForm);
      setSelectedRoomId("");
      setRequestCode(newRequestCode);
      setMessage("Room borrowing request submitted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit room borrowing request.");
    }
  };

  return (
    <div className="rb-app">
      <div className="rb-section-heading">
        <div>
          <h2>Borrow Room</h2>
          <p>Select an available room and submit a borrowing request.</p>
        </div>
      </div>

      <form className="rb-form" onSubmit={handleSubmit}>
        <div className="rb-form-grid">
          <label className="rb-full">
            Select Room *
            <select
              value={selectedRoomId}
              onChange={(event) => setSelectedRoomId(event.target.value)}
            >
              <option value="">Choose an available room</option>
              {availableRooms.map((room) => (
                <option key={room.id} value={room.id}>
                  {room.roomName} - {room.building} ({room.roomType})
                </option>
              ))}
            </select>
          </label>

          {selectedRoom && (
            <div className="rb-selected-room rb-full">
              <strong>{selectedRoom.roomName}</strong>
              <span>
                {selectedRoom.building} • {selectedRoom.roomType}
              </span>
              <small>Capacity: {selectedRoom.capacity}</small>
              <small>Facilities: {selectedRoom.facilities || "-"}</small>
            </div>
          )}

          <label>
            Borrower Name *
            <input
              type="text"
              name="borrowerName"
              placeholder="Example: Juan Dela Cruz"
              value={formData.borrowerName}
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
            Organization / Section
            <input
              type="text"
              name="organization"
              placeholder="Example: BSIT 3A"
              value={formData.organization}
              onChange={handleChange}
            />
          </label>

          <label>
            Borrow Date *
            <input
              type="date"
              name="borrowDate"
              value={formData.borrowDate}
              onChange={handleChange}
            />
          </label>

          <label>
            Start Time *
            <input
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleChange}
            />
          </label>

          <label>
            End Time *
            <input
              type="time"
              name="endTime"
              value={formData.endTime}
              onChange={handleChange}
            />
          </label>

          <label className="rb-full">
            Purpose *
            <textarea
              name="purpose"
              rows="4"
              placeholder="Example: Group meeting, seminar, practice, review session"
              value={formData.purpose}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="rb-form-message">{message}</p>}

        {requestCode && (
          <div className="rb-receipt">
            <span>Your Room Request Code</span>
            <strong>{requestCode}</strong>
          </div>
        )}

        <button className="rb-submit-btn" type="submit">
          Submit Request
        </button>
      </form>
    </div>
  );
}

export default RoomBorrowRequest;