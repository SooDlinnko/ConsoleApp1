import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Main } from "../../pages/main/Main/Main";
import ProfileSettings from "../../pages/profileSettings/ProfileSettings";
import { Layout } from "../Layout/Layout";

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="/" element={<Main />} />
                    <Route path="/ProfileSettings" element={<ProfileSettings />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};
