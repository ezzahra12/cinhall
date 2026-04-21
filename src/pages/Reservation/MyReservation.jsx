import { useEffect, useState } from "react";
import Alert from "../../components/Alert";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function MyReservations() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [cancellingId, setCancellingId] = useState(null);
  
  const token = localStorage.getItem("token");

  const getReservations = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/reservations", {
        headers: { Authorization: token },
      });
      const data = await res.json();
      setReservations(data);
    } catch (err) {
      setMessageType("error");
      setMessage("Failed to load reservations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getReservations();
  }, []);

  const cancelReservation = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this reservation?")) return;
    
    setCancellingId(id);
    
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/reservations/${id}`, {
        method: "DELETE",
        headers: { Authorization: token },
      });

      if (res.ok) {
        setMessageType("success");
        setMessage("Reservation cancelled successfully");
        getReservations();
      } else {
        setMessageType("error");
        setMessage("Failed to cancel reservation");
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Server error");
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusClass = (status) => {
    switch(status) {
      case 'paid': return 'status-paid';
      case 'pending': return 'status-pending';
      case 'cancelled': return 'status-cancelled';
      default: return '';
    }
  };

  const getStatusText = (status) => {
    switch(status) {
      case 'paid': return '✅ Paid';
      case 'pending': return '⏳ Pending Payment';
      case 'cancelled': return '❌ Cancelled';
      default: return status;
    }
  };

  if (loading) return <LoadingSpinner message="Loading your reservations..." />;

  return (
    <div className="container fade-in">
      <h2 style={{ textAlign: "center", color: "white", marginBottom: "2rem" }}>
        🎟️ My Reservations
      </h2>
      
      <div className="reservations-list">
        {reservations.length === 0 ? (
          <div className="card" style={{ textAlign: "center" }}>
            <p>No reservations found.</p>
            <p>🎬 Book your first movie now!</p>
          </div>
        ) : (
          reservations.map((r) => (
            <div key={r.id} className="reservation-card">
              <div className="reservation-info">
                <p><strong>🎬 Film:</strong> {r.seance?.film?.title || "N/A"}</p>
                <p><strong>🕒 Showtime:</strong> {new Date(r.seance?.start_time).toLocaleString()}</p>
                <p><strong>💺 Seats:</strong> {r.number_of_seats}</p>
                <p><strong>💰 Total Price:</strong> ${(r.seance?.price * r.number_of_seats) || 0}</p>
                <p>
                  <strong>Status:</strong> 
                  <span className={`status ${getStatusClass(r.status)}`}>
                    {getStatusText(r.status)}
                  </span>
                </p>
              </div>
              
              {r.status === "pending" && (
                <button 
                  className="btn btn-danger" 
                  onClick={() => cancelReservation(r.id)}
                  disabled={cancellingId === r.id}
                >
                  {cancellingId === r.id ? "Cancelling..." : "Cancel Reservation"}
                </button>
              )}
            </div>
          ))
        )}
      </div>
      
      <Alert type={messageType} message={message} />
    </div>
  );
}