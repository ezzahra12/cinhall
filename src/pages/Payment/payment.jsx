import { useState, useEffect } from "react";
import Alert from "../../components/Alert";
import LoadingSpinner from "../../components/LoadingSpinner";

export default function Payment() {
  const [reservations, setReservations] = useState([]);
  const [reservationId, setReservationId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  
  const token = localStorage.getItem("token");

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/reservations", {
      headers: {
        Authorization: token,
        "Content-Type": "application/json",
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setReservations(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  }, []);

  const handlePay = async (e) => {
    e.preventDefault();

    if (!reservationId || !paymentMethod) {
      setMessageType("error");
      setMessage("Please select a reservation and enter payment method");
      return;
    }

    setProcessing(true);

    try {
      const res = await fetch("http://127.0.0.1:8000/api/payments/stripe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({
          reservation_id: reservationId,
          payment_method_id: paymentMethod,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessageType("success");
        setMessage("Payment successful! 🎉 Your tickets have been confirmed.");
        setReservationId("");
        setPaymentMethod("");
      } else {
        setMessageType("error");
        setMessage(data.error || "Payment failed. Please try again.");
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Server error. Please try again later.");
    } finally {
      setProcessing(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading reservations..." />;

  const pendingReservations = reservations.filter(r => r.status === "pending");

  return (
    <div className="container fade-in">
      <div className="card">
        <h2>💳 Make a Payment</h2>
        
        <form onSubmit={handlePay}>
          <div className="form-group">
            <label>Select Reservation</label>
            <select 
              value={reservationId} 
              onChange={(e) => setReservationId(e.target.value)}
              required
            >
              <option value="">Choose a reservation</option>
              {pendingReservations.map((r) => (
                <option key={r.id} value={r.id}>
                  #{r.id} - {r.number_of_seats} seat(s) - {r.seance?.start_time || "No date"}
                </option>
              ))}
            </select>
            {pendingReservations.length === 0 && (
              <small style={{ color: "var(--warning)" }}>
                No pending reservations found
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Payment Method ID</label>
            <input
              type="text"
              placeholder="Enter payment method (e.g., pm_card_visa)"
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              required
            />
            <small>Test cards: pm_card_visa, pm_card_mastercard</small>
          </div>

          <button 
            type="submit" 
            className="btn btn-success btn-block" 
            disabled={processing || pendingReservations.length === 0}
          >
            {processing ? "Processing..." : "Pay Now"}
          </button>
        </form>

        <Alert type={messageType} message={message} />
      </div>
    </div>
  );
}