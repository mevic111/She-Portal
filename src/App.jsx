import { Route, Routes } from "react-router-dom";
import AdminDashboardPage from "./pages/Admin/AdminDashboardPage";
import AdminStudentDetailPage from "./pages/Admin/AdminStudentDetailPage";
import AdminStudentsPage from "./pages/Admin/AdminStudentsPage";
import DashboardPage from "./pages/DashboardPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import LandingPage from "./pages/LandingPage";
import LessonPage from "./pages/LessonPage";
import QuizPage from "./pages/QuizPage";
import QuizResultPage from "./pages/QuizResultPage";
import SettingsPage from "./pages/SettingsPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/courses/detail" element={<CourseDetailPage />} />
      <Route path="/lesson" element={<LessonPage />} />
      <Route path="/quiz" element={<QuizPage />} />
      <Route path="/quiz/result" element={<QuizResultPage />} />
      <Route path="/settings" element={<SettingsPage />} />
      <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
      <Route path="/admin/students" element={<AdminStudentsPage />} />
      <Route path="/admin/students/detail" element={<AdminStudentDetailPage />} />
      <Route path="/" element={<LandingPage />} />
    </Routes>
  );
}

export default App;
