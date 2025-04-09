import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Main } from "../../pages/main/Main/Main";
import { SchedulePage } from "../../pages/main/Main/schedule/SchedulePage";

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Main />} />
                <Route path="/schedule" element={<SchedulePage />} />
            </Routes>
        </BrowserRouter>
    );
};
