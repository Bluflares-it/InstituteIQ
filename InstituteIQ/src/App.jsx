import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Auth/Login";
import StudentProfile from "./pages/Profile/StudentProfile";
import TeacherProfile from "./pages/Profile/TeacherProfile";
import InstituteProfile from "./pages/Profile/InstituteProfile";
import SuperAdminProfile from "./pages/Profile/SuperAdminProfile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login/student" />} />
        <Route path="/login/:role" element={<Login />} />
        <Route path="/profile/student" element={<StudentProfile />} />
        <Route path="/profile/teacher" element={<TeacherProfile />} />
        <Route path="/profile/institute" element={<InstituteProfile />} />
        <Route path="/profile/superadmin" element={<SuperAdminProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
