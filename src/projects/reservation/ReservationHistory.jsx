import { useEffect, useMemo, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../../firebase";

function ReservationHistory() {
  const [reservations, setReservations] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");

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
        .sort((a, b) => {
          const dateA = new Date(a.updatedAt || a.createdAt);
          const dateB = new Date(b.updatedAt || b.createdAt);
          return dateB - dateA;
        });

      setReservations(formattedReservations);
    });

    return () => unsubscribe();
  }, []);

  const historyReservations = useMemo(() => {
    if (statusFilter === "all") {
      return reservations;
    }

    return reservations.filter(
      (reservation) => reservation.status === statusFilter
    );
  }, [reservations, statusFilter]);

  const formatDate = (value) => {
    if (!value) return "N/A";

    return new Date(value).toLocaleString("en-PH", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  return (
    <main className="reservation-history-page">
      <section className="reservation-card">
        <div className="reservation-section-header">
          <div>
            <h2>Reservation History</h2>
            <p>View all reservation records.</p>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="declined">Declined</option>
            <option value="cancelled">Cancelled</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {historyReservations.length === 0 ? (
          <div className="reservation-empty-box">No reservation history.</div>
        ) : (
          <div className="reservation-history-grid">
            {historyReservations.map((reservation) => (
              <article
                className="reservation-history-card"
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
                <p>
                  Updated: <strong>{formatDate(reservation.updatedAt)}</strong>
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default ReservationHistory;