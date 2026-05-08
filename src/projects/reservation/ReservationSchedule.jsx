import { useEffect, useMemo, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../../firebase";

function ReservationSchedule() {
  const [reservations, setReservations] = useState([]);
  const [resources, setResources] = useState([]);
  const [dateFilter, setDateFilter] = useState("");
  const [resourceFilter, setResourceFilter] = useState("all");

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
          const dateA = `${a.reservationDate} ${a.startTime}`;
          const dateB = `${b.reservationDate} ${b.startTime}`;
          return new Date(dateA) - new Date(dateB);
        });

      setReservations(formattedReservations);
    });

    return () => unsubscribe();
  }, []);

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

  const scheduleReservations = useMemo(() => {
    return reservations.filter((reservation) => {
      const isVisible = ["approved", "pending"].includes(reservation.status);

      if (!isVisible) return false;

      if (dateFilter && reservation.reservationDate !== dateFilter) {
        return false;
      }

      if (
        resourceFilter !== "all" &&
        reservation.resourceId !== resourceFilter
      ) {
        return false;
      }

      return true;
    });
  }, [reservations, dateFilter, resourceFilter]);

  return (
    <main className="reservation-schedule-page">
      <section className="reservation-card">
        <div className="reservation-section-header">
          <div>
            <h2>Reservation Schedule</h2>
            <p>View pending and approved reservations.</p>
          </div>
        </div>

        <div className="reservation-filter-row">
          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
          />

          <select
            value={resourceFilter}
            onChange={(e) => setResourceFilter(e.target.value)}
          >
            <option value="all">All Resources</option>
            {resources.map((resource) => (
              <option key={resource.id} value={resource.id}>
                {resource.name}
              </option>
            ))}
          </select>

          <button
            className="reservation-secondary-btn"
            onClick={() => {
              setDateFilter("");
              setResourceFilter("all");
            }}
          >
            Clear Filters
          </button>
        </div>
      </section>

      <section className="reservation-card">
        {scheduleReservations.length === 0 ? (
          <div className="reservation-empty-box">No schedule found.</div>
        ) : (
          <div className="reservation-schedule-grid">
            {scheduleReservations.map((reservation) => (
              <article
                className="reservation-schedule-card"
                key={reservation.reservationCode}
              >
                <div>
                  <span className={`reservation-status ${reservation.status}`}>
                    {reservation.status}
                  </span>
                  <h3>{reservation.resourceName}</h3>
                </div>

                <p>
                  Code: <strong>{reservation.reservationCode}</strong>
                </p>
                <p>
                  Customer: <strong>{reservation.customerName}</strong>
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
                  Guests / Users:{" "}
                  <strong>{reservation.numberOfGuests || 1}</strong>
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default ReservationSchedule;