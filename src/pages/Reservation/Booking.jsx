import { useEffect, useState } from "react";
import Alert from "../../components/Alert";
import LoadingSpinner from "../../components/LoadingSpinner";
import FormInput from "../../components/FormInput";

export default function Booking() {
  const [seances, setSeances] = useState([]);
  const [seanceId, setSeanceId] = useState("");
  const [seats, setSeats] = useState(1);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/seances")
      .then((res) => res.json())
      .then((data) => {
        setSeances(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/reservations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          seance_id: parseInt(seanceId),
          number_of_seats: parseInt(seats),
        }),
      });

      const data = await res.json();

      if (res.status === 201) {
        setMessageType("success");
        setMessage("Reservation created successfully! 🎟️ Please proceed to payment.");
        setSeanceId("");
        setSeats(1);
      } else {
        setMessageType("error");
        setMessage(data.error || data.message || "Failed to create reservation");
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Server error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading available seances..." />;

  const availableSeances = seances.filter(s => s.status !== "completed");

  return (
    <div className="container fade-in">
      <div className="card">
        <h2>🎬 Book a Seance</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Showtime</label>
            <select 
              value={seanceId} 
              onChange={(e) => setSeanceId(e.target.value)}
              required
            >
              <option value="">Choose a showtime</option>
              {availableSeances.map((s) => (
                <option key={s.id} value={s.id}>
                  {new Date(s.start_time).toLocaleString()} | {s.type} | ${s.price}
                </option>
              ))}
            </select>
          </div>

          <FormInput
            label="Number of Seats"
            type="number"
            min="1"
            max="10"
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
            required
          />

          <button 
            type="submit" 
            className="btn btn-primary btn-block" 
            disabled={submitting || !seanceId}
          >
            {submitting ? "Reserving..." : "Reserve Now"}
          </button>
        </form>

        <Alert type={messageType} message={message} />
      </div>
    </div>
  );
}