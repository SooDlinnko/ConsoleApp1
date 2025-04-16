import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Main } from "../../pages/main/Main/Main";
import { Layout } from "../Layout/Layout";
import { SchedulePage } from "../../pages/main/Main/schedule/SchedulePage/SchedulePage";

export const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="/" element={<Main />} />
                    <Route path="/schedule" element={<SchedulePage />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};
