function LogoutButton() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  };

  return (
    <button className="btn btn-danger" onClick={handleLogout} style={{ padding: "0.5rem 1rem" }}>
      🚪 Logout
    </button>
  );
}

export default LogoutButton;