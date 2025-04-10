import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Main } from "../../pages/main/Main/Main";
import { Layout } from "../Layout/Layout";
import StudentProfilePage from "../../pages/studentProfilePage/StudentProfilePage";

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="/" element={<Main />} />
                    <Route
                        path="/profile-page"
                        element={<StudentProfilePage />}
                    />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};
