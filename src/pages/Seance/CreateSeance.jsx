import { useState, useEffect } from "react";
import Alert from "../../components/Alert";
import LoadingSpinner from "../../components/LoadingSpinner";
import FormInput from "../../components/FormInput";

export default function CreateSeance() {
  const [filmId, setFilmId] = useState("");
  const [films, setFilms] = useState([]);
  const [startTime, setStartTime] = useState("");
  const [type, setType] = useState("normale");
  const [roomId, setRoomId] = useState("");
  const [rooms, setRooms] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [price, setPrice] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    Promise.all([
      fetch("http://127.0.0.1:8000/api/films").then(res => res.json()),
      fetch("http://127.0.0.1:8000/api/rooms", {
        headers: { Authorization: token }
      }).then(res => res.json())
    ]).then(([filmsData, roomsData]) => {
      setFilms(filmsData);
      setRooms(roomsData);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/admin/seances", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          film_id: parseInt(filmId),
          room_id: parseInt(roomId),
          start_time: startTime,
          type,
          price: Number(price),
        }),
      });

      const data = await res.json();

      if (res.status === 201) {
        setMessageType("success");
        setMessage("Seance created successfully! 🎟️");
        setFilmId("");
        setRoomId("");
        setStartTime("");
        setPrice("");
      } else {
        setMessageType("error");
        setMessage(data.message || "Error creating seance");
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Server error");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading data..." />;

  return (
    <div className="container fade-in">
      <div className="card">
        <h2>🎟️ Create New Seance</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Select Film</label>
            <select value={filmId} onChange={(e) => setFilmId(e.target.value)} required>
              <option value="">Choose a film</option>
              {films.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.title} ({f.duration} min)
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Select Room</label>
            <select value={roomId} onChange={(e) => setRoomId(e.target.value)} required>
              <option value="">Choose a room</option>
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name} ({r.type}) - {r.total_seats} seats
                </option>
              ))}
            </select>
          </div>

          <FormInput
            label="Start Time"
            type="datetime-local"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            required
          />

          <div className="form-group">
            <label>Seance Type</label>
            <select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="normale">Standard</option>
              <option value="vip">VIP</option>
            </select>
          </div>

          <FormInput
            label="Price ($)"
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="0.00"
            required
          />

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Creating..." : "Create Seance"}
          </button>
        </form>

        <Alert type={messageType} message={message} />
      </div>
    </div>
  );
}