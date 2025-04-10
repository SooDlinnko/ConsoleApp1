import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Main } from "../../pages/main/Main/Main";
import StudentProfilePage from "../../pages/studentProfilePage/StudentProfilePage";

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Main />} />
                <Route path="/profile-page" element={<StudentProfilePage />} />
            </Routes>
        </BrowserRouter>
    );
};
