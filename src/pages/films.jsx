import { useEffect, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Films() {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const getFilms = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/films");
      if (!res.ok) throw new Error("Failed to fetch films");
      const data = await res.json();
      setFilms(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getFilms();
  }, []);

  if (loading) return <LoadingSpinner message="Loading amazing films..." />;
  if (error) return <div className="container"><div className="alert alert-error">{error}</div></div>;

  return (
    <div className="container fade-in">
      <h1 style={{ textAlign: "center", color: "white", marginBottom: "2rem" }}>
        🎬 Our Films Collection
      </h1>

      {films.length === 0 ? (
        <div className="card" style={{ textAlign: "center" }}>
          <p>No films available at the moment.</p>
        </div>
      ) : (
        <div className="films-grid">
          {films.map((film) => (
            <div key={film.id} className="film-card">
              <div className="film-card-content">
                <h2>{film.title}</h2>
                <p><strong>🎭 Genre:</strong> {film.genre?.name || "Not specified"}</p>
                <p><strong>📝 Description:</strong> {film.description}</p>
                <p><strong>⏱️ Duration:</strong> {film.duration} minutes</p>
                
                <h4>🎫 Showtimes:</h4>
                {film.seances?.length > 0 ? (
                  <ul className="seances-list">
                    {film.seances.map((s) => (
                      <li key={s.id}>
                        🕒 {new Date(s.start_time).toLocaleString()} | 
                        🎟️ {s.type} | 
                        💰 ${s.price}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No showtimes available</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}