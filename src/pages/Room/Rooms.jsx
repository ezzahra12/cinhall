import { useEffect, useState } from "react";
import Alert from "../../components/Alert";
import LoadingSpinner from "../../components/LoadingSpinner";
import FormInput from "../../components/FormInput";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [name, setName] = useState("");
  const [type, setType] = useState("normale");
  const [totalSeats, setTotalSeats] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");

  const token = localStorage.getItem("token");

  const fetchRooms = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/rooms", {
        headers: { Authorization: token },
      });
      const data = await res.json();
      setRooms(data);
    } catch (err) {
      setMessageType("error");
      setMessage("Failed to load rooms");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/rooms", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          name,
          type,
          total_seats: Number(totalSeats),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessageType("success");
        setMessage("Room created successfully!");
        setRooms([...rooms, data.room]);
        setName("");
        setTotalSeats("");
      } else {
        setMessageType("error");
        setMessage(data.message || "Failed to create room");
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Server error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) return;

    try {
      await fetch(`http://127.0.0.1:8000/api/rooms/${id}`, {
        method: "DELETE",
        headers: { Authorization: token },
      });
      setRooms(rooms.filter((r) => r.id !== id));
      setMessageType("success");
      setMessage("Room deleted successfully");
    } catch (err) {
      setMessageType("error");
      setMessage("Failed to delete room");
    }
  };

  if (loading) return <LoadingSpinner message="Loading rooms..." />;

  return (
    <div className="container fade-in">
      <div className="card">
        <h2>🏠 Manage Rooms</h2>
        
        <form onSubmit={handleCreate}>
          <FormInput
            label="Room Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Hall 1, VIP Room"
            required
          />
          
          <div className="form-group">
            <label>Room Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="normale">Standard</option>
              <option value="vip">VIP</option>
            </select>
          </div>
          
          <FormInput
            label="Total Seats"
            type="number"
            value={totalSeats}
            onChange={(e) => setTotalSeats(e.target.value)}
            placeholder="Number of seats"
            required
          />
          
          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Creating..." : "Create Room"}
          </button>
        </form>
        
        <Alert type={messageType} message={message} />
      </div>

      <div className="films-grid" style={{ marginTop: "2rem" }}>
        {rooms.map((r) => (
          <div key={r.id} className="film-card">
            <div className="film-card-content">
              <h2>{r.name}</h2>
              <p><strong>🏷️ Type:</strong> {r.type.toUpperCase()}</p>
              <p><strong>💺 Seats:</strong> {r.total_seats}</p>
              <button className="btn btn-danger" onClick={() => handleDelete(r.id)}>
                Delete Room
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}