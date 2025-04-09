import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StudentListPage from "./pages/studentListPage/StudentListPage";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<StudentListPage />} />
            </Routes>
        </Router>
    );
}

export default App;
