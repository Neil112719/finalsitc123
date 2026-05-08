import { useEffect, useMemo, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../../firebase";

function BorrowHistory() {
  const [borrowRequests, setBorrowRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    const requestsRef = ref(db, "borrowRequests");

    const unsubscribe = onValue(requestsRef, (snapshot) => {
      if (!snapshot.exists()) {
        setBorrowRequests([]);
        return;
      }

      const data = snapshot.val();

      const formattedRequests = Object.keys(data)
        .map((key) => ({
          id: key,
          ...data[key],
        }))
        .sort((a, b) => {
          const dateA = new Date(a.updatedAt || a.createdAt);
          const dateB = new Date(b.updatedAt || b.createdAt);
          return dateB - dateA;
        });

      setBorrowRequests(formattedRequests);
    });

    return () => unsubscribe();
  }, []);

  const filteredRequests = useMemo(() => {
    if (statusFilter === "all") return borrowRequests;

    return borrowRequests.filter((request) => request.status === statusFilter);
  }, [borrowRequests, statusFilter]);

  const isOverdue = (request) => {
    if (request.status !== "released") return false;
    if (!request.dueDate) return false;

    const today = new Date().toISOString().slice(0, 10);
    return request.dueDate < today;
  };

  return (
    <main className="library-history-page">
      <section className="library-card">
        <div className="library-section-header">
          <div>
            <h2>Borrow History</h2>
            <p>View all borrow request records.</p>
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="released">Released</option>
            <option value="returned">Returned</option>
            <option value="declined">Declined</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>
      </section>

      <section className="library-card">
        {filteredRequests.length === 0 ? (
          <div className="library-empty-box">No borrow history found.</div>
        ) : (
          <div className="library-history-grid">
            {filteredRequests.map((request) => (
              <article className="library-history-card" key={request.borrowCode}>
                <div className="library-card-header">
                  <h3>{request.borrowCode}</h3>
                  <span className={`library-status ${request.status}`}>
                    {isOverdue(request) ? "overdue" : request.status}
                  </span>
                </div>

                <p>
                  Borrower: <strong>{request.borrowerName}</strong>
                </p>
                <p>
                  Student ID: <strong>{request.studentId}</strong>
                </p>
                <p>
                  Book: <strong>{request.bookTitle}</strong>
                </p>
                <p>
                  Request Date: <strong>{request.requestDate}</strong>
                </p>
                <p>
                  Borrow Date: <strong>{request.borrowDate || "N/A"}</strong>
                </p>
                <p>
                  Due Date: <strong>{request.dueDate || "N/A"}</strong>
                </p>
                <p>
                  Return Date: <strong>{request.returnDate || "N/A"}</strong>
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default BorrowHistory;