import { useEffect, useMemo, useState } from "react";
import { onValue, push, ref, set } from "firebase/database";
import { db } from "../../firebase";
import "./styles/equipmentBorrowing.css";

const initialForm = {
  borrowerName: "",
  contactNumber: "",
  organization: "",
  purpose: "",
  borrowDate: "",
  returnDate: "",
  quantity: 1,
};

function generateRequestCode() {
  const randomNumber = Math.floor(100000 + Math.random() * 900000);
  return `EQP-${randomNumber}`;
}

function EquipmentBorrowRequest() {
  const [equipment, setEquipment] = useState([]);
  const [selectedEquipmentId, setSelectedEquipmentId] = useState("");
  const [formData, setFormData] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [requestCode, setRequestCode] = useState("");

  useEffect(() => {
    const equipmentRef = ref(db, "equipmentBorrowingApp/equipment");

    const unsubscribe = onValue(equipmentRef, (snapshot) => {
      const data = snapshot.val();

      if (!data) {
        setEquipment([]);
        return;
      }

      const equipmentList = Object.entries(data).map(([id, value]) => ({
        id,
        ...value,
      }));

      equipmentList.sort((a, b) =>
        a.equipmentName.localeCompare(b.equipmentName)
      );

      setEquipment(equipmentList);
    });

    return () => unsubscribe();
  }, []);

  const availableEquipment = useMemo(() => {
    return equipment.filter(
      (item) => item.status === "Available" && Number(item.availableQuantity) > 0
    );
  }, [equipment]);

  const selectedEquipment = useMemo(() => {
    return equipment.find((item) => item.id === selectedEquipmentId);
  }, [equipment, selectedEquipmentId]);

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
      !selectedEquipmentId ||
      !formData.borrowerName.trim() ||
      !formData.contactNumber.trim() ||
      !formData.purpose.trim() ||
      !formData.borrowDate ||
      !formData.returnDate ||
      !formData.quantity ||
      Number(formData.quantity) <= 0
    ) {
      setMessage("Please select equipment and complete all required fields.");
      return;
    }

    if (formData.returnDate < formData.borrowDate) {
      setMessage("Return date must not be earlier than borrow date.");
      return;
    }

    if (Number(formData.quantity) > Number(selectedEquipment.availableQuantity)) {
      setMessage("Requested quantity is greater than available quantity.");
      return;
    }

    try {
      const newRequestCode = generateRequestCode();
      const requestsRef = ref(db, "equipmentBorrowingApp/requests");
      const newRequestRef = push(requestsRef);

      await set(newRequestRef, {
        requestCode: newRequestCode,
        equipmentId: selectedEquipment.id,
        equipmentName: selectedEquipment.equipmentName,
        category: selectedEquipment.category,
        location: selectedEquipment.location,
        quantity: Number(formData.quantity),
        borrowerName: formData.borrowerName.trim(),
        contactNumber: formData.contactNumber.trim(),
        organization: formData.organization.trim(),
        purpose: formData.purpose.trim(),
        borrowDate: formData.borrowDate,
        returnDate: formData.returnDate,
        status: "Pending",
        staffRemarks: "",
        createdAt: new Date().toISOString(),
        updatedAt: "",
        returnedAt: "",
      });

      setFormData(initialForm);
      setSelectedEquipmentId("");
      setRequestCode(newRequestCode);
      setMessage("Equipment borrowing request submitted successfully.");
    } catch (error) {
      console.error(error);
      setMessage("Failed to submit equipment borrowing request.");
    }
  };

  return (
    <div className="eb-app">
      <div className="eb-section-heading">
        <div>
          <h2>Borrow Equipment</h2>
          <p>Select available equipment and submit a borrowing request.</p>
        </div>
      </div>

      <form className="eb-form" onSubmit={handleSubmit}>
        <div className="eb-form-grid">
          <label className="eb-full">
            Select Equipment *
            <select
              value={selectedEquipmentId}
              onChange={(event) => setSelectedEquipmentId(event.target.value)}
            >
              <option value="">Choose available equipment</option>
              {availableEquipment.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.equipmentName} - {item.category} (
                  {item.availableQuantity} available)
                </option>
              ))}
            </select>
          </label>

          {selectedEquipment && (
            <div className="eb-selected-equipment eb-full">
              <strong>{selectedEquipment.equipmentName}</strong>
              <span>
                {selectedEquipment.category} • {selectedEquipment.location}
              </span>
              <small>Available: {selectedEquipment.availableQuantity}</small>
              <small>Condition: {selectedEquipment.condition}</small>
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
            Quantity *
            <input
              type="number"
              name="quantity"
              min="1"
              max={selectedEquipment?.availableQuantity || 1}
              value={formData.quantity}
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
            Expected Return Date *
            <input
              type="date"
              name="returnDate"
              value={formData.returnDate}
              onChange={handleChange}
            />
          </label>

          <label className="eb-full">
            Purpose *
            <textarea
              name="purpose"
              rows="4"
              placeholder="Example: Classroom presentation, event, laboratory activity"
              value={formData.purpose}
              onChange={handleChange}
            />
          </label>
        </div>

        {message && <p className="eb-form-message">{message}</p>}

        {requestCode && (
          <div className="eb-receipt">
            <span>Your Equipment Request Code</span>
            <strong>{requestCode}</strong>
          </div>
        )}

        <button className="eb-submit-btn" type="submit">
          Submit Request
        </button>
      </form>
    </div>
  );
}

export default EquipmentBorrowRequest;