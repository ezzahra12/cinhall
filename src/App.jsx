import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./pages/register";
import Login from "./pages/login";
import LogoutButton from "./pages/logout";
import Films from "./pages/films";
import CreateGenre from "./pages/Genre/CreateGenre";
import CreateFilm from "./pages/Film/CreateFilm";
import CreateSeance from "./pages/Seance/CreateSeance";
import Booking from "./pages/Reservation/Booking";
import MyReservations from "./pages/Reservation/MyReservation";
import Payment from "./pages/Payment/payment";
import Tickets from "./pages/Ticket/Tickets";
import Rooms from "./pages/Room/Rooms";
import ProtectedRoute from "./components/ProtectedRoute";
import "./App.css";

function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const isAdmin = token && role === "admin";

  return (
    <Router>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">🎬 CinéHall</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/films">Films</Link>

          {/* ADMIN ONLY */}
          {isAdmin && (
            <>
              <Link to="/create-genre">➕ Genre</Link>
              <Link to="/create-film">🎬 Film</Link>
              <Link to="/create-seance">🎟️ Seance</Link>
              <Link to="/rooms">🏠 Rooms</Link>
            </>
          )}

          {/* USER CONNECTED */}
          {token && (
            <>
              <Link to="/booking">🎫 Book</Link>
              <Link to="/my-reservations">📋 My Reservations</Link>
              <Link to="/payment">💳 Payment</Link>
              <Link to="/tickets">🎟️ Tickets</Link>
            </>
          )}
        </div>

        <div className="nav-auth">
          {!token && <Link to="/register">Register</Link>}
          {!token && <Link to="/login">Login</Link>}
          {token && <LogoutButton />}
        </div>
      </nav>

      {/* ROUTES */}
      <Routes>
        <Route
          path="/"
          element={
            <div className="welcome fade-in">
              <h1>🎬 Welcome to CinéHall</h1>
              <p>Your premier movie booking platform</p>
            </div>
          }
        />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/films" element={<Films />} />

        {/* ADMIN ROUTES */}
        <Route path="/create-genre" element={   <ProtectedRoute roleRequired="admin">     <CreateGenre />   </ProtectedRoute> }/>
        <Route path="/create-film" element={   <ProtectedRoute roleRequired="admin">     <CreateFilm />   </ProtectedRoute> }/>
        <Route path="/create-seance" element={   <ProtectedRoute roleRequired="admin">     <CreateSeance />   </ProtectedRoute> }/>
        <Route path="/rooms" element={   <ProtectedRoute roleRequired="admin">     <Rooms />   </ProtectedRoute> }/>

        {/* USER ROUTES */}
        <Route path="/booking" element={   <ProtectedRoute>     <Booking />   </ProtectedRoute> }/>
        <Route path="/my-reservations" element={   <ProtectedRoute>     <MyReservations />   </ProtectedRoute> }/>
        <Route path="/payment" element={   <ProtectedRoute>     <Payment />   </ProtectedRoute> }/>
        <Route path="/tickets" element={   <ProtectedRoute>     <Tickets />   </ProtectedRoute> }/>
      </Routes>
    </Router>
  );
}

export default App;