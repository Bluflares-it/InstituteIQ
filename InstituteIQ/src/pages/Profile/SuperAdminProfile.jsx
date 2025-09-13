import { useNavigate } from "react-router-dom";

function SuperAdminProfile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/login/superadmin");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Super Admin Dashboard</h1>
      <p>Welcome Super Admin!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default SuperAdminProfile;
