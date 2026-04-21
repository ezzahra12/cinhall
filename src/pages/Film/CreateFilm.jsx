import { useState, useEffect } from "react";
import Alert from "../../components/Alert";
import LoadingSpinner from "../../components/LoadingSpinner";
import FormInput from "../../components/FormInput";

export default function CreateFilm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [genreId, setGenreId] = useState("");
  const [genres, setGenres] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/genres")
      .then((res) => res.json())
      .then((data) => {
        setGenres(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/admin/films", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          title,
          description,
          duration: parseInt(duration),
          genre_id: parseInt(genreId),
        }),
      });

      const data = await res.json();

      if (res.status === 201) {
        setMessageType("success");
        setMessage("Film created successfully! 🎬");
        setTitle("");
        setDescription("");
        setDuration("");
        setGenreId("");
      } else {
        setMessageType("error");
        setMessage(data.message || "Error creating film");
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Server error");
    } finally {
      setLoading(false);
    }
  };

  if (loading && genres.length === 0) return <LoadingSpinner />;

  return (
    <div className="container fade-in">
      <div className="card">
        <h2>🎬 Create New Film</h2>
        
        <form onSubmit={handleSubmit}>
          <FormInput
            label="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter film title"
            required
          />
          
          <div className="form-group">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter film description"
              rows="4"
              required
            />
          </div>
          
          <FormInput
            label="Duration (minutes)"
            type="number"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="120"
            required
          />
          
          <div className="form-group">
            <label>Genre</label>
            <select value={genreId} onChange={(e) => setGenreId(e.target.value)} required>
              <option value="">Select Genre</option>
              {genres.map((g) => (
                <option key={g.id} value={g.id}>
                  {g.name}
                </option>
              ))}
            </select>
          </div>
          
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "Creating..." : "Create Film"}
          </button>
        </form>
        
        <Alert type={messageType} message={message} />
      </div>
    </div>
  );
}