import { useState } from "react";
import Alert from "../../components/Alert";
import FormInput from "../../components/FormInput";

export default function Tickets() {
  const [reservationId, setReservationId] = useState("");
  const [ticket, setTicket] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token");

  const downloadPdf = async (id) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/ticket/${id}/pdf`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `ticket_${id}.pdf`;
      a.click();
      window.URL.revokeObjectURL(url);
      
      setMessageType("success");
      setMessage("Ticket downloaded successfully!");
    } catch (err) {
      setMessageType("error");
      setMessage("Failed to download ticket");
    }
  };

  const generateTicket = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`http://127.0.0.1:8000/api/generate-ticket/${reservationId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
      });

      const data = await res.json();

      if (res.ok) {
        setTicket(data);
        setMessageType("success");
        setMessage("Ticket generated successfully!");
      } else {
        setMessageType("error");
        setMessage(data.message || "Failed to generate ticket");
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
        <h2>🎟️ Generate Your Ticket</h2>
        
        <form onSubmit={generateTicket}>
          <FormInput
            label="Reservation ID"
            type="number"
            value={reservationId}
            onChange={(e) => setReservationId(e.target.value)}
            placeholder="Enter your reservation number"
            required
          />
          
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? "Generating..." : "Generate Ticket"}
          </button>
        </form>

        {ticket && (
          <div style={{ marginTop: "2rem", padding: "1rem", background: "#f5f5f5", borderRadius: "8px" }}>
            <h3>Ticket Details</h3>
            <p><strong>🎟️ Ticket ID:</strong> {ticket.id}</p>
            <p><strong>📱 QR Code:</strong> {ticket.qr_code}</p>
            <button 
              className="btn btn-success" 
              onClick={() => downloadPdf(ticket.id)}
              style={{ marginTop: "1rem" }}
            >
              📥 Download PDF Ticket
            </button>
          </div>
        )}
        
        <Alert type={messageType} message={message} />
      </div>
    </div>
  );
}