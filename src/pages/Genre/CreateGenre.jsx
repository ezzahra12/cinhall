import { useState } from "react";
import Alert from "../../components/Alert";
import FormInput from "../../components/FormInput";

export default function CreateGenre() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("http://127.0.0.1:8000/api/admin/genres", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({ name }),
      });

      const data = await res.json();

      if (res.status === 200 || res.status === 201) {
        setMessageType("success");
        setMessage("Genre created successfully! 🎭");
        setName("");
      } else {
        setMessageType("error");
        setMessage(data.message || "Error creating genre");
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container fade-in">
      <div className="card">
        <h2>🎭 Create New Genre</h2>
        
        <form onSubmit={handleSubmit}>
          <FormInput
            label="Genre Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter genre name (e.g., Action, Comedy)"
            required
          />
          
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "Creating..." : "Create Genre"}
          </button>
        </form>
        
        <Alert type={messageType} message={message} />
      </div>
    </div>
  );
}