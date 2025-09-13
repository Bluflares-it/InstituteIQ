import { useNavigate } from "react-router-dom";

function StudentProfile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/login/student");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Student Dashboard</h1>
      <p>Welcome Student!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default StudentProfile;
