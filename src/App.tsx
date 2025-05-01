import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Register from "./pages/Auth/register";
import PrivateRoute from "./components/PrivateRoute";
import MainLayout from "./MainLayout"; 
import { SchedulePage } from "./pages/Schedule/SchedulePage";
import MainPage from "./pages/MainPages";
import StudentListPage from "./pages/studentListPage/StudentListPage";
import AuthBox from "./pages/Auth/AuthBox";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<AuthBox />} />

        <Route path="/main" element={<PrivateRoute />}>
          <Route element={<MainLayout />}>
            <Route index element={<SchedulePage />} />
            <Route path="schedule" element={<SchedulePage />} />
            <Route index element={<MainPage />} />
            <Route path="tasks" element={<MainPage />} />
            <Route path="student-list-page" element={<StudentListPage />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
