import { useState } from "react";
import Alert from "../components/Alert";
import FormInput from "../components/FormInput";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("info");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (password !== passwordConfirmation) {
      setMessageType("error");
      setMessage("Passwords do not match");
      setIsLoading(false);
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          password,
          password_confirmation: passwordConfirmation
        }),
      });

      const data = await res.json();

      if (res.status === 201) {
        setMessageType("success");
        setMessage("Registration successful! Please login.");
        setName("");
        setEmail("");
        setPassword("");
        setPasswordConfirmation("");
      } else {
        setMessageType("error");
        setMessage(data.message || "Error registering user");
      }
    } catch (err) {
      setMessageType("error");
      setMessage("Server error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container fade-in">
      <div className="card">
        <h2>📝 Create Account</h2>
        <form onSubmit={handleSubmit}>
          <FormInput
            label="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            required
          />
          <FormInput
            label="Email Address"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
          />
          <FormInput
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a password"
            required
          />
          <FormInput
            label="Confirm Password"
            type="password"
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            placeholder="Confirm your password"
            required
          />
          <button type="submit" className="btn btn-primary btn-block" disabled={isLoading}>
            {isLoading ? "Registering..." : "Register"}
          </button>
        </form>
        <Alert type={messageType} message={message} />
        <p style={{ marginTop: "1rem", textAlign: "center" }}>
          Already have an account? <a href="/login" style={{ color: "var(--primary)" }}>Login here</a>
        </p>
      </div>
    </div>
  );
}