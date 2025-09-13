import { useNavigate } from "react-router-dom";

function InstituteProfile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/login/institute");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Institute Dashboard</h1>
      <p>Welcome Institute!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default InstituteProfile;
