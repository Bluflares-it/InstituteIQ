import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const { role } = useParams(); // student, teacher, institute, superadmin
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // ✅ Static credentials
  const credentials = {
    student: { username: "student", password: "12345" },
    teacher: { username: "teacher", password: "12345" },
    institute: { username: "institute", password: "12345" },
    superadmin: { username: "admin", password: "12345" },
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const user = credentials[role];

    if (user && username === user.username && password === user.password) {
      // store simple auth flag
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", role);

      navigate(`/profile/${role}`);
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>{role?.charAt(0).toUpperCase() + role?.slice(1)} Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <br />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br />
        <button type="submit">Login</button>
      </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default Login;
