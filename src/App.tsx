import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StudentProfilePage from "./pages/studentProfilePage/StudentProfilePage";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<StudentProfilePage />} />
            </Routes>
        </Router>
    );
}

export default App;
