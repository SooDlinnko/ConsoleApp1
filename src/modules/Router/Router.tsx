import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Main } from "../../pages/main/Main/Main";
import ProfileSettings from "../../pages/profileSettings/ProfileSettings";

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Main />} />
                <Route path="/ProfileSettings" element={<ProfileSettings />} />
            </Routes>
        </BrowserRouter>
    );
};
