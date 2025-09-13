import { useNavigate } from "react-router-dom";

function TeacherProfile() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("role");
    navigate("/login/teacher");
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Teacher Dashboard</h1>
      <p>Welcome Teacher!</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default TeacherProfile;
