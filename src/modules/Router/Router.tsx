import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Main } from "../../pages/main/Main/Main";
import { Layout } from "../Layout/Layout";
import StudentListPage from "../../pages/studentListPage/StudentListPage";

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="/" element={<Main />} />
                    <Route
                        path="/student-list-page"
                        element={<StudentListPage />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};
