import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Main } from "../../pages/main/Main/Main";
import ProfileSettings from "../../pages/profileSettings/ProfileSettings";
import StudentProfilePage from "../../pages/studentProfilePage/StudentProfilePage";
import { Layout } from "../Layout/Layout";
import { SchedulePage } from "../../pages/main/Main/schedule/SchedulePage/SchedulePage";
import StudentListPage from "../../pages/studentListPage/StudentListPage";

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route
                        path="/profile-page"
                        element={<StudentProfilePage />}
                    />
                    <Route path="/" element={<Main />} />
                    <Route
                        path="/ProfileSettings"
                        element={<ProfileSettings />}
                    />
                    <Route path="/schedule" element={<SchedulePage />} />
                    <Route
                        path="/student-list-page"
                        element={<StudentListPage />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};
